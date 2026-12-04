import { Mic, MicOff, Phone, PhoneOff, Video, VideoOff, Volume2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { CallSession, User } from '../types';
import { Avatar } from './Avatar';

interface CallOverlayModalProps {
  currentUser: User;
  incomingCall: CallSession | null;
  activeCall: CallSession | null;
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  callStateLabel: string;
  callDurationSec: number;
  micMuted: boolean;
  camEnabled: boolean;
  callError: string;
  onAcceptIncoming: (call: CallSession) => void;
  onDeclineIncoming: (call: CallSession) => void;
  onEndCall: () => void;
  onToggleMic: () => void;
  onToggleCam: () => void;
}

function formatCallDuration(sec: number): string {
  const mins = Math.floor(sec / 60);
  const secs = sec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function CallOverlayModal({
  currentUser,
  incomingCall,
  activeCall,
  localStream,
  remoteStream,
  callStateLabel,
  callDurationSec,
  micMuted,
  camEnabled,
  callError,
  onAcceptIncoming,
  onDeclineIncoming,
  onEndCall,
  onToggleMic,
  onToggleCam,
}: CallOverlayModalProps) {
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const audioEl = remoteAudioRef.current;
    if (audioEl) {
      audioEl.srcObject = remoteStream || null;
      if (remoteStream) {
        void audioEl.play().catch(() => {});
      }
    }
    const rVideo = remoteVideoRef.current;
    if (rVideo) {
      rVideo.srcObject = remoteStream || null;
      if (remoteStream) {
        void rVideo.play().catch(() => {});
      }
    }
  }, [remoteStream, activeCall?.id, activeCall?.call_type]);

  useEffect(() => {
    const lVideo = localVideoRef.current;
    if (lVideo) {
      lVideo.srcObject = localStream || null;
      if (localStream) {
        void lVideo.play().catch(() => {});
      }
    }
  }, [localStream, activeCall?.id, activeCall?.call_type, camEnabled]);

  if (!incomingCall && !activeCall) return null;

  if (incomingCall && !activeCall) {
    const isVideo = incomingCall.call_type === 'video';
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
        <div className="w-full max-w-sm rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-2xl text-center space-y-5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
            {isVideo ? <Video className="h-3.5 w-3.5" /> : <Phone className="h-3.5 w-3.5" />}
            <span>{isVideo ? 'Incoming Video Call' : 'Incoming Voice Call'}</span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <Avatar
                name={incomingCall.caller_name}
                src={incomingCall.caller_avatar}
                size="xl"
              />
              <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white animate-pulse">
                <Volume2 className="h-3.5 w-3.5" />
              </span>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                {incomingCall.caller_name}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Calling you on HSC ULTIMATE OS...
              </p>
            </div>
          </div>

          {callError && (
            <p className="rounded-xl bg-red-50 dark:bg-red-950/40 px-3 py-2 text-xs text-red-600 dark:text-red-300">
              {callError}
            </p>
          )}

          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={() => onDeclineIncoming(incomingCall)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 hover:bg-red-500 px-4 py-3 text-sm font-semibold text-white transition-colors"
            >
              <PhoneOff className="h-4 w-4" />
              <span>Decline</span>
            </button>
            <button
              type="button"
              onClick={() => onAcceptIncoming(incomingCall)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition-colors"
            >
              {isVideo ? <Video className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
              <span>Answer</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!activeCall) return null;

  const isCaller = activeCall.caller_id === currentUser.id;
  const peerName = isCaller ? activeCall.callee_name : activeCall.caller_name;
  const peerAvatar = isCaller ? activeCall.callee_avatar : activeCall.caller_avatar;
  const isVideo = activeCall.call_type === 'video';
  const hasRemoteVideo = Boolean(remoteStream && remoteStream.getVideoTracks().length > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 backdrop-blur-md p-4">
      {/* Persistent audio element ensures remote voice plays cleanly for both audio and video calls */}
      <audio ref={remoteAudioRef} autoPlay playsInline className="hidden" />

      <div className="w-full max-w-2xl rounded-3xl border border-zinc-800 bg-zinc-900 text-white shadow-2xl overflow-hidden flex flex-col">
        <div className="px-5 py-3.5 border-b border-zinc-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar name={peerName} src={peerAvatar} size="sm" />
            <div className="min-w-0">
              <h3 className="font-display text-sm font-bold truncate">{peerName}</h3>
              <p className="text-xs text-zinc-400">
                {isVideo ? 'Video Call' : 'Voice Call'} · {callStateLabel}
              </p>
            </div>
          </div>

          <span className="font-mono text-xs tabular-nums rounded-lg bg-zinc-800 px-2.5 py-1 text-emerald-400 font-semibold">
            {activeCall.status === 'active' ? formatCallDuration(callDurationSec) : '00:00'}
          </span>
        </div>

        <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] bg-zinc-950 flex items-center justify-center">
          {isVideo && hasRemoteVideo ? (
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              muted
              className="h-full w-full max-h-[440px] object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-3 p-8 text-center">
              <Avatar name={peerName} src={peerAvatar} size="xl" />
              <p className="font-display text-lg font-bold">{peerName}</p>
              <p className="text-xs text-zinc-400">{callStateLabel}</p>
            </div>
          )}

          {isVideo && localStream && (
            <div className="absolute bottom-3 right-3 h-28 w-20 sm:h-32 sm:w-24 rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-900 shadow-lg">
              {camEnabled ? (
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center text-[10px] text-zinc-400 gap-1">
                  <VideoOff className="h-4 w-4" />
                  <span>Cam off</span>
                </div>
              )}
            </div>
          )}
        </div>

        {callError && (
          <div className="px-5 py-2 bg-red-950/60 border-t border-red-900/60 text-xs text-red-200 text-center">
            {callError}
          </div>
        )}

        <div className="px-5 py-4 border-t border-zinc-800 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onToggleMic}
            aria-label={micMuted ? 'Unmute microphone' : 'Mute microphone'}
            className={`h-12 w-12 rounded-2xl flex items-center justify-center border transition-colors ${
              micMuted
                ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                : 'border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700'
            }`}
          >
            {micMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>

          {isVideo && (
            <button
              type="button"
              onClick={onToggleCam}
              aria-label={camEnabled ? 'Turn off camera' : 'Turn on camera'}
              className={`h-12 w-12 rounded-2xl flex items-center justify-center border transition-colors ${
                !camEnabled
                  ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                  : 'border-zinc-700 bg-zinc-800 text-white hover:bg-zinc-700'
              }`}
            >
              {camEnabled ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
            </button>
          )}

          <button
            type="button"
            onClick={onEndCall}
            aria-label="End call"
            className="h-12 px-6 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
          >
            <PhoneOff className="h-4 w-4" />
            <span>End Call</span>
          </button>
        </div>
      </div>
    </div>
  );
}
