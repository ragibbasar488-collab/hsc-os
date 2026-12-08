import { resolveApiUrl } from './runtimeOrigin';

export interface ApiTimingSample {
  id: string;
  endpoint: string;
  method: string;
  status: number;
  durationMs: number;
  ok: boolean;
  timestamp: number;
}

export interface EndpointMetricSummary {
  endpoint: string;
  count: number;
  avgMs: number;
  maxMs: number;
  p95Ms: number;
  errorCount: number;
  lastStatus: number;
  lastTimestamp: number;
}

export interface MountTimingSample {
  view: string;
  durationMs: number;
  timestamp: number;
}

export interface ViewMountSummary {
  view: string;
  mounts: number;
  avgMs: number;
  maxMs: number;
  lastMs: number;
  lastTimestamp: number;
}

export interface PerfSnapshot {
  totalRequests: number;
  avgLatencyMs: number;
  p95LatencyMs: number;
  errorRatePct: number;
  slowCount: number;
  avgMountMs: number;
  hydrationMs: number | null;
  endpoints: EndpointMetricSummary[];
  mounts: ViewMountSummary[];
  recentApiSamples: ApiTimingSample[];
  environment: {
    effectiveType: string;
    deviceMemoryGb: number | null;
    jsHeapUsedMb: number | null;
    domNodeCount: number;
  };
}

const MAX_API_SAMPLES = 250;
const MAX_MOUNT_SAMPLES = 120;
const SLOW_API_THRESHOLD_MS = 800;

const apiSamples: ApiTimingSample[] = [];
const mountSamples: MountTimingSample[] = [];
let hydrationDurationMs: number | null = null;
const listeners = new Set<() => void>();

function notifyListeners(): void {
  for (const listener of listeners) {
    try {
      listener();
    } catch {
      // Ignore subscriber errors
    }
  }
}

export function normalizeEndpointLabel(rawUrl: string): string {
  try {
    const clean = rawUrl.split('?')[0].split('#')[0];
    const parsed = clean.startsWith('http') ? new URL(clean).pathname : clean;
    return (
      parsed
        .replace(/\/api\/files\/[^/]+\/[^/]+/, '/api/files/:fileId/:name')
        .replace(/\/[0-9a-f]{24,}\b/gi, '/:id')
        .replace(/\/\d+\b/g, '/:num') || '/'
    );
  } catch {
    return rawUrl.slice(0, 80);
  }
}

export function recordApiTiming(input: {
  endpoint: string;
  method?: string;
  status: number;
  durationMs: number;
  ok?: boolean;
}): void {
  const duration = Math.max(0, Math.round(input.durationMs));
  const status = Number.isFinite(input.status) ? input.status : 0;
  const ok = typeof input.ok === 'boolean' ? input.ok : status >= 200 && status < 400;

  apiSamples.push({
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    endpoint: normalizeEndpointLabel(input.endpoint),
    method: (input.method || 'GET').toUpperCase(),
    status,
    durationMs: duration,
    ok,
    timestamp: Date.now(),
  });

  if (apiSamples.length > MAX_API_SAMPLES) {
    apiSamples.splice(0, apiSamples.length - MAX_API_SAMPLES);
  }
  notifyListeners();
}

export async function timedFetch(
  input: RequestInfo | URL,
  init?: RequestInit,
  endpointOverride?: string
): Promise<Response> {
  const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const urlLabel =
    endpointOverride ||
    (typeof input === 'string'
      ? input
      : input instanceof URL
        ? input.pathname
        : input.url);
  const method = (init?.method || (typeof input !== 'string' && !(input instanceof URL) ? input.method : 'GET') || 'GET').toUpperCase();

  const resolvedInput = typeof input === 'string' ? resolveApiUrl(input) : input;

  try {
    const response = await fetch(resolvedInput, init);
    const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt;
    recordApiTiming({
      endpoint: urlLabel,
      method,
      status: response.status,
      durationMs: elapsed,
      ok: response.ok,
    });
    return response;
  } catch (err) {
    const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt;
    recordApiTiming({
      endpoint: urlLabel,
      method,
      status: 0,
      durationMs: elapsed,
      ok: false,
    });
    throw err;
  }
}

export function recordMountTiming(view: string, durationMs: number): void {
  const cleanView = String(view || 'unknown').trim() || 'unknown';
  const duration = Math.max(0, Math.round(durationMs * 10) / 10);
  mountSamples.push({
    view: cleanView,
    durationMs: duration,
    timestamp: Date.now(),
  });
  if (mountSamples.length > MAX_MOUNT_SAMPLES) {
    mountSamples.splice(0, mountSamples.length - MAX_MOUNT_SAMPLES);
  }
  notifyListeners();
}

export function recordHydrationTiming(durationMs: number): void {
  if (hydrationDurationMs === null && Number.isFinite(durationMs)) {
    hydrationDurationMs = Math.max(0, Math.round(durationMs));
    notifyListeners();
  }
}

export function clearPerfMetrics(): void {
  apiSamples.length = 0;
  mountSamples.length = 0;
  notifyListeners();
}

export function subscribePerfSnapshot(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function percentile95(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const idx = Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95));
  return Math.round(sorted[idx]);
}

export function getPerfSnapshot(): PerfSnapshot {
  const durations = apiSamples.map((s) => s.durationMs);
  const totalRequests = apiSamples.length;
  const avgLatencyMs =
    totalRequests > 0 ? Math.round(durations.reduce((acc, v) => acc + v, 0) / totalRequests) : 0;
  const p95LatencyMs = percentile95(durations);
  const errorCount = apiSamples.filter((s) => !s.ok).length;
  const errorRatePct = totalRequests > 0 ? Math.round((errorCount / totalRequests) * 1000) / 10 : 0;
  const slowCount = apiSamples.filter((s) => s.durationMs > SLOW_API_THRESHOLD_MS).length;

  const endpointGroups = new Map<string, ApiTimingSample[]>();
  for (const sample of apiSamples) {
    const key = `${sample.method} ${sample.endpoint}`;
    const list = endpointGroups.get(key) || [];
    list.push(sample);
    endpointGroups.set(key, list);
  }

  const endpoints: EndpointMetricSummary[] = Array.from(endpointGroups.entries())
    .map(([endpoint, list]) => {
      const listDurations = list.map((item) => item.durationMs);
      const sum = listDurations.reduce((a, b) => a + b, 0);
      const last = list[list.length - 1];
      return {
        endpoint,
        count: list.length,
        avgMs: Math.round(sum / list.length),
        maxMs: Math.max(...listDurations),
        p95Ms: percentile95(listDurations),
        errorCount: list.filter((item) => !item.ok).length,
        lastStatus: last.status,
        lastTimestamp: last.timestamp,
      };
    })
    .sort((a, b) => b.avgMs - a.avgMs);

  const mountGroups = new Map<string, MountTimingSample[]>();
  for (const m of mountSamples) {
    const list = mountGroups.get(m.view) || [];
    list.push(m);
    mountGroups.set(m.view, list);
  }

  const mounts: ViewMountSummary[] = Array.from(mountGroups.entries())
    .map(([view, list]) => {
      const listDurations = list.map((item) => item.durationMs);
      const last = list[list.length - 1];
      return {
        view,
        mounts: list.length,
        avgMs: Math.round((listDurations.reduce((a, b) => a + b, 0) / list.length) * 10) / 10,
        maxMs: Math.max(...listDurations),
        lastMs: last.durationMs,
        lastTimestamp: last.timestamp,
      };
    })
    .sort((a, b) => b.avgMs - a.avgMs);

  const avgMountMs =
    mountSamples.length > 0
      ? Math.round((mountSamples.reduce((a, b) => a + b.durationMs, 0) / mountSamples.length) * 10) / 10
      : 0;

  let effectiveType = 'unknown';
  let deviceMemoryGb: number | null = null;
  let jsHeapUsedMb: number | null = null;
  let domNodeCount = 0;

  if (typeof navigator !== 'undefined') {
    const navAny = navigator as Navigator & {
      connection?: { effectiveType?: string };
      deviceMemory?: number;
    };
    if (navAny.connection?.effectiveType) effectiveType = navAny.connection.effectiveType;
    if (typeof navAny.deviceMemory === 'number') deviceMemoryGb = navAny.deviceMemory;
  }

  if (typeof performance !== 'undefined') {
    const perfAny = performance as Performance & {
      memory?: { usedJSHeapSize?: number };
    };
    if (perfAny.memory?.usedJSHeapSize) {
      jsHeapUsedMb = Math.round((perfAny.memory.usedJSHeapSize / (1024 * 1024)) * 10) / 10;
    }
  }

  if (typeof document !== 'undefined') {
    domNodeCount = document.getElementsByTagName('*').length;
  }

  return {
    totalRequests,
    avgLatencyMs,
    p95LatencyMs,
    errorRatePct,
    slowCount,
    avgMountMs,
    hydrationMs: hydrationDurationMs,
    endpoints,
    mounts,
    recentApiSamples: apiSamples.slice(-20).reverse(),
    environment: {
      effectiveType,
      deviceMemoryGb,
      jsHeapUsedMb,
      domNodeCount,
    },
  };
}
