import { Activity, Cpu, Gauge, RefreshCw, Trash2, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  clearPerfMetrics,
  getPerfSnapshot,
  subscribePerfSnapshot,
  timedFetch,
  type PerfSnapshot,
} from '../lib/perfDiagnostics';

export function AdminDiagnosticsPanel() {
  const [snapshot, setSnapshot] = useState<PerfSnapshot>(() => getPerfSnapshot());
  const [probing, setProbing] = useState(false);
  const [probeResult, setProbeResult] = useState<{
    ok: boolean;
    ms: number;
    sqlConfigured?: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    setSnapshot(getPerfSnapshot());
    const unsub = subscribePerfSnapshot(() => {
      setSnapshot(getPerfSnapshot());
    });
    const timer = window.setInterval(() => {
      setSnapshot(getPerfSnapshot());
    }, 3000);
    return () => {
      unsub();
      window.clearInterval(timer);
    };
  }, []);

  const handleRunHealthProbe = async () => {
    setProbing(true);
    const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
    try {
      const res = await timedFetch('/api/health', { cache: 'no-store' });
      const elapsed = Math.round(
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) - start
      );
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        sqlConfigured?: boolean;
      };
      setProbeResult({
        ok: res.ok && Boolean(data.ok),
        ms: elapsed,
        sqlConfigured: data.sqlConfigured,
        message: res.ok
          ? `/api/health responded HTTP ${res.status} in ${elapsed} ms`
          : `/api/health returned HTTP ${res.status}`,
      });
    } catch (err) {
      const elapsed = Math.round(
        (typeof performance !== 'undefined' ? performance.now() : Date.now()) - start
      );
      setProbeResult({
        ok: false,
        ms: elapsed,
        message: err instanceof Error ? err.message : 'Health probe failed',
      });
    } finally {
      setProbing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
            <Gauge className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            <span>Performance Diagnostics (&apos;Furious&apos; Mode Monitor)</span>
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Live API response latencies, React view mount durations, and runtime bottleneck telemetry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={probing}
            onClick={() => void handleRunHealthProbe()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${probing ? 'animate-spin' : ''}`} />
            <span>{probing ? 'Probing...' : 'Probe /api/health'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              clearPerfMetrics();
              setProbeResult(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Reset Metrics</span>
          </button>
        </div>
      </div>

      {probeResult && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2 ${
            probeResult.ok
              ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
              : 'border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300'
          }`}
        >
          <span className="font-medium tabular-nums">{probeResult.message}</span>
          {typeof probeResult.sqlConfigured === 'boolean' && (
            <span className="text-[11px] opacity-85">
              PostgreSQL / SQL Repo: {probeResult.sqlConfigured ? 'Configured' : 'Firestore-Primary'}
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
          <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-violet-500" />
            <span>Avg API Latency</span>
          </p>
          <p className="font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1">
            {snapshot.avgLatencyMs} <span className="text-xs font-normal text-zinc-500">ms</span>
          </p>
          <p className="text-[11px] text-zinc-500 mt-1 tabular-nums">
            p95: {snapshot.p95LatencyMs} ms · {snapshot.totalRequests} calls
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
          <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-emerald-500" />
            <span>Avg View Mount</span>
          </p>
          <p className="font-mono text-2xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1">
            {snapshot.avgMountMs} <span className="text-xs font-normal text-zinc-500">ms</span>
          </p>
          <p className="text-[11px] text-zinc-500 mt-1 tabular-nums">
            Hydration: {snapshot.hydrationMs !== null ? `${snapshot.hydrationMs} ms` : '—'}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
          <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
            Slow Calls (&gt;800ms)
          </p>
          <p
            className={`font-mono text-2xl font-bold tabular-nums mt-1 ${
              snapshot.slowCount > 0
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {snapshot.slowCount}
          </p>
          <p className="text-[11px] text-zinc-500 mt-1 tabular-nums">
            Error rate: {snapshot.errorRatePct}%
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4">
          <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 text-sky-500" />
            <span>Client Runtime</span>
          </p>
          <p className="font-mono text-lg font-bold tabular-nums text-zinc-950 dark:text-zinc-50 mt-1">
            {snapshot.environment.domNodeCount} <span className="text-xs font-normal text-zinc-500">DOM</span>
          </p>
          <p className="text-[11px] text-zinc-500 mt-1 tabular-nums">
            Net: {snapshot.environment.effectiveType}
            {snapshot.environment.jsHeapUsedMb !== null
              ? ` · Heap ${snapshot.environment.jsHeapUsedMb} MB`
              : ''}
          </p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40">
            <h4 className="font-display text-sm font-bold">API Endpoint Latency Breakdown</h4>
            <p className="text-[11px] text-zinc-500">Sorted slowest average latency first to highlight bottlenecks</p>
          </div>
          {snapshot.endpoints.length === 0 ? (
            <p className="p-6 text-center text-xs text-zinc-500">
              No API telemetry recorded in this session yet. Click &ldquo;Probe /api/health&rdquo; or use AI Studio / Board Results / Chat uploads.
            </p>
          ) : (
            <div className="overflow-x-auto max-h-80 overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500">
                    <th className="py-2 px-3 font-medium">Endpoint</th>
                    <th className="py-2 px-2 font-medium text-right">Calls</th>
                    <th className="py-2 px-2 font-medium text-right">Avg</th>
                    <th className="py-2 px-2 font-medium text-right">p95</th>
                    <th className="py-2 px-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  {snapshot.endpoints.map((ep) => {
                    const isSlow = ep.avgMs > 800;
                    return (
                      <tr key={ep.endpoint} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30">
                        <td className="py-2 px-3 font-mono text-[11px] text-zinc-800 dark:text-zinc-200 max-w-[200px] truncate" title={ep.endpoint}>
                          {ep.endpoint}
                        </td>
                        <td className="py-2 px-2 text-right font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                          {ep.count}
                        </td>
                        <td className="py-2 px-2 text-right font-mono tabular-nums">
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${
                              isSlow
                                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            {ep.avgMs} ms
                          </span>
                        </td>
                        <td className="py-2 px-2 text-right font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                          {ep.p95Ms} ms
                        </td>
                        <td className="py-2 px-3 text-right font-mono tabular-nums">
                          <span
                            className={
                              ep.errorCount > 0
                                ? 'text-rose-600 dark:text-rose-400 font-semibold'
                                : 'text-zinc-500'
                            }
                          >
                            {ep.lastStatus || 'ERR'}
                            {ep.errorCount > 0 ? ` (${ep.errorCount} err)` : ''}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40">
            <h4 className="font-display text-sm font-bold">Component &amp; View Mount Durations</h4>
            <p className="text-[11px] text-zinc-500">Measures lazy chunk switch + first animation frame paint</p>
          </div>
          {snapshot.mounts.length === 0 ? (
            <p className="p-6 text-center text-xs text-zinc-500">
              Switch between Study Feed, Academic Hub, Formula Vault, and AI Studio to record view mount speeds.
            </p>
          ) : (
            <div className="overflow-x-auto max-h-80 overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500">
                    <th className="py-2 px-3 font-medium">View</th>
                    <th className="py-2 px-2 font-medium text-right">Mounts</th>
                    <th className="py-2 px-2 font-medium text-right">Avg</th>
                    <th className="py-2 px-2 font-medium text-right">Max</th>
                    <th className="py-2 px-3 font-medium text-right">Last</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  {snapshot.mounts.map((m) => (
                    <tr key={m.view} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30">
                      <td className="py-2 px-3 font-mono text-[11px] font-semibold text-zinc-800 dark:text-zinc-200">
                        {m.view}
                      </td>
                      <td className="py-2 px-2 text-right font-mono tabular-nums text-zinc-500">
                        {m.mounts}
                      </td>
                      <td className="py-2 px-2 text-right font-mono tabular-nums">
                        <span
                          className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${
                            m.avgMs > 250
                              ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                              : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          {m.avgMs} ms
                        </span>
                      </td>
                      <td className="py-2 px-2 text-right font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                        {m.maxMs} ms
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums text-zinc-500">
                        {m.lastMs} ms
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
