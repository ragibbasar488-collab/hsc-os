import type { CallType } from '../types';

export const WEBRTC_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
  ],
};

export async function acquireCallMedia(callType: CallType): Promise<MediaStream> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Camera and microphone calling is not supported in this browser.');
  }
  try {
    return await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: callType === 'video' ? { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } : false,
    });
  } catch (err) {
    const name = (err as { name?: string })?.name || '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      throw new Error(
        callType === 'video'
          ? 'Please allow camera and microphone permissions to start a video call.'
          : 'Please allow microphone permission to start a voice call.'
      );
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      throw new Error(
        callType === 'video'
          ? 'No camera or microphone detected on this device.'
          : 'No microphone detected on this device.'
      );
    }
    throw new Error(
      err instanceof Error ? err.message : 'Could not access microphone/camera for this call.'
    );
  }
}

export function stopMediaStream(stream: MediaStream | null | undefined): void {
  if (!stream) return;
  for (const track of stream.getTracks()) {
    try {
      track.stop();
    } catch {
      // ignore stop errors
    }
  }
}

export function startCallTone(kind: 'outgoing' | 'incoming'): () => void {
  if (typeof window === 'undefined') return () => {};
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return () => {};

  let ctx: AudioContext | null = null;
  let stopped = false;

  const playPulse = () => {
    if (stopped) return;
    try {
      if (!ctx) {
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(kind === 'incoming' ? 587.33 : 440, now);
      if (kind === 'incoming') {
        osc.frequency.setValueAtTime(783.99, now + 0.16);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'incoming' ? 0.38 : 0.25));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + (kind === 'incoming' ? 0.4 : 0.28));
    } catch {
      // AudioContext autoplay may wait for user interaction
    }
  };

  playPulse();
  const intervalId = window.setInterval(playPulse, kind === 'incoming' ? 1800 : 2200);

  return () => {
    stopped = true;
    window.clearInterval(intervalId);
    if (ctx) {
      void ctx.close().catch(() => {});
      ctx = null;
    }
  };
}
