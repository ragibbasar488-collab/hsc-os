import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, firebaseAuth, handleFirestoreError, OperationType } from './firebase';

const MEDIA_PREFIX = 'media://';
const MAX_MEDIA_DATA_URL_LENGTH = 890_000;
const memoryCache = new Map<string, string>();
const inFlight = new Map<string, Promise<string>>();

function generateMediaId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `m_${Date.now().toString(36)}_${rand}`;
}

async function compressImageToDataUrl(file: Blob): Promise<string> {
  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Invalid image file.'));
      el.src = bitmapUrl;
    });

    const attempt = (maxDim: number, quality: number): string => {
      const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
      const width = Math.max(1, Math.round((img.width || 1) * scale));
      const height = Math.max(1, Math.round((img.height || 1) * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Image processing is not supported in this browser.');
      ctx.drawImage(img, 0, 0, width, height);
      return canvas.toDataURL('image/jpeg', quality);
    };

    let dataUrl = attempt(1280, 0.78);
    if (dataUrl.length > MAX_MEDIA_DATA_URL_LENGTH) {
      dataUrl = attempt(960, 0.66);
    }
    if (dataUrl.length > MAX_MEDIA_DATA_URL_LENGTH) {
      dataUrl = attempt(720, 0.55);
    }
    if (dataUrl.length > MAX_MEDIA_DATA_URL_LENGTH) {
      throw new Error('Image is still too large after compression. Please pick a smaller photo.');
    }
    return dataUrl;
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to encode audio recording.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read media file.'));
    reader.readAsDataURL(blob);
  });
}

export async function uploadCloudMedia(
  file: File | Blob,
  kind: 'image' | 'audio'
): Promise<{ url: string; mimeType: string; size: number }> {
  const uid = firebaseAuth.currentUser?.uid;
  if (!uid) {
    throw new Error('You must be signed in to upload media.');
  }

  let dataUrl: string;
  let mimeType: string;

  if (kind === 'image') {
    if (file.size > 20 * 1024 * 1024) {
      throw new Error('Image exceeds 20MB limit.');
    }
    dataUrl = await compressImageToDataUrl(file);
    mimeType = 'image/jpeg';
  } else {
    dataUrl = await blobToDataUrl(file);
    if (dataUrl.length > MAX_MEDIA_DATA_URL_LENGTH) {
      throw new Error('Voice note is too long for cloud storage. Please keep recordings under 90 seconds.');
    }
    mimeType = file.type || 'audio/webm';
  }

  const mediaId = generateMediaId();
  const payload = {
    id: mediaId,
    owner_uid: uid,
    mime_type: mimeType,
    data_url: dataUrl,
    size: dataUrl.length,
    created_at: new Date().toISOString(),
  };

  try {
    await setDoc(doc(db, 'media', mediaId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `media/${mediaId}`);
  }

  const uri = `${MEDIA_PREFIX}${mediaId}`;
  memoryCache.set(uri, dataUrl);
  return { url: uri, mimeType, size: dataUrl.length };
}

export async function resolveCloudMediaUrl(src?: string): Promise<string> {
  if (!src) return '';
  if (!src.startsWith(MEDIA_PREFIX)) return src;
  const cached = memoryCache.get(src);
  if (cached) return cached;

  const existingPromise = inFlight.get(src);
  if (existingPromise) return existingPromise;

  const mediaId = src.slice(MEDIA_PREFIX.length);
  const promise = (async () => {
    try {
      const snap = await getDoc(doc(db, 'media', mediaId));
      if (!snap.exists()) return '';
      const dataUrl = String(snap.data()?.data_url || '');
      if (dataUrl) memoryCache.set(src, dataUrl);
      return dataUrl;
    } catch (error) {
      console.error('Failed to resolve media', mediaId, error);
      return '';
    } finally {
      inFlight.delete(src);
    }
  })();

  inFlight.set(src, promise);
  return promise;
}

function mimeToExt(mime: string): string {
  const m = mime.toLowerCase();
  if (m.includes('png')) return 'png';
  if (m.includes('webp')) return 'webp';
  if (m.includes('gif')) return 'gif';
  return 'jpg';
}

export async function downloadCloudMedia(src: string, filenameBase = 'ragverse27-photo'): Promise<void> {
  const resolved = await resolveCloudMediaUrl(src);
  if (!resolved) {
    throw new Error('Image is still loading or unavailable.');
  }

  let blob: Blob;
  if (resolved.startsWith('data:')) {
    const commaIdx = resolved.indexOf(',');
    const header = resolved.slice(0, commaIdx);
    const body = resolved.slice(commaIdx + 1);
    const mimeMatch = header.match(/data:([^;]+)/i);
    const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    const binary = atob(body);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    blob = new Blob([bytes], { type: mime });
  } else {
    const res = await fetch(resolved);
    if (!res.ok) throw new Error('Failed to fetch image for download.');
    blob = await res.blob();
  }

  const ext = mimeToExt(blob.type || 'image/jpeg');
  const safeBase =
    filenameBase
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'ragverse27-photo';
  const filename = `${safeBase}.${ext}`;

  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}

