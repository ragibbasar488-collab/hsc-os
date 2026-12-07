import { Camera, CheckCircle2, RefreshCw, ShieldAlert, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppLanguage } from '../lib/i18n';
import { uploadPrivateVerificationSelfie } from '../lib/media';
import { submitGenderVerificationSelfie } from '../lib/store';
import type { User } from '../types';

interface LiveSelfieVerifyModalProps {
  currentUser: User;
  appLang?: AppLanguage;
  onClose: () => void;
  onVerified: (updatedUser: User) => void;
}

export function LiveSelfieVerifyModal({
  currentUser,
  appLang = 'en',
  onClose,
  onVerified,
}: LiveSelfieVerifyModalProps) {
  const bn = appLang === 'bn';
  const bnRef = useRef(bn);
  bnRef.current = bn;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const capturedUrlRef = useRef<string>('');
  const mountedRef = useRef(true);

  const [cameraState, setCameraState] = useState<'starting' | 'ready' | 'captured' | 'error'>('starting');
  const [cameraError, setCameraError] = useState('');
  const [capturedUrl, setCapturedUrl] = useState('');
  const [capturedBlob, setCapturedBlob] = useState<Blob | null>(null);
  const [capturedAtText, setCapturedAtText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const clearCapturedMedia = useCallback(() => {
    if (capturedUrlRef.current) {
      URL.revokeObjectURL(capturedUrlRef.current);
      capturedUrlRef.current = '';
    }
    setCapturedUrl('');
    setCapturedBlob(null);
    setCapturedAtText('');
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    stopCamera();
    clearCapturedMedia();
    setCameraState('starting');
    setCameraError('');

    const isBn = bnRef.current;
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraState('error');
      setCameraError(
        isBn
          ? 'এই ব্রাউজারে লাইভ ক্যামেরা পাওয়া যায়নি। Chrome বা Safari ব্যবহার করুন।'
          : 'Live camera access is unavailable in this browser. Please use Chrome or Safari.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });

      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      if (mountedRef.current) {
        setCameraState('ready');
      }
    } catch {
      if (!mountedRef.current) return;
      setCameraState('error');
      setCameraError(
        bnRef.current
          ? 'ক্যামেরা পারমিশন পাওয়া যায়নি। ব্রাউজার সেটিংস থেকে ফ্রন্ট ক্যামেরা অনুমতি দিন।'
          : 'Camera permission denied. Allow front camera access in browser settings and retry.'
      );
    }
  }, [clearCapturedMedia, stopCamera]);

  useEffect(() => {
    mountedRef.current = true;
    void startCamera();
    return () => {
      mountedRef.current = false;
      stopCamera();
      if (capturedUrlRef.current) {
        URL.revokeObjectURL(capturedUrlRef.current);
        capturedUrlRef.current = '';
      }
    };
  }, [startCamera, stopCamera]);

  const handleCapture = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      setCameraError(
        bn
          ? 'ক্যামেরা ফ্রেম এখনো প্রস্তুত হয়নি—এক সেকেন্ড অপেক্ষা করে আবার চাপুন।'
          : 'Camera feed is still warming up—wait a second and tap capture again.'
      );
      return;
    }

    const canvas = document.createElement('canvas');
    const maxW = 720;
    const scale = video.videoWidth > maxW ? maxW / video.videoWidth : 1;
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Mirror front camera consistently with live preview
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob || !mountedRef.current) return;
        stopCamera();
        clearCapturedMedia();
        const url = URL.createObjectURL(blob);
        capturedUrlRef.current = url;
        setCapturedBlob(blob);
        setCapturedUrl(url);
        setCapturedAtText(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        setCameraError('');
        setCameraState('captured');
      },
      'image/jpeg',
      0.88
    );
  };

  const handleSubmit = async () => {
    if (!capturedBlob) return;
    setSubmitting(true);
    setCameraError('');
    try {
      const uploaded = await uploadPrivateVerificationSelfie(capturedBlob);
      const updated = await submitGenderVerificationSelfie(currentUser.id, uploaded.url);
      stopCamera();
      clearCapturedMedia();
      onVerified(updated);
      onClose();
    } catch (err) {
      setCameraError(
        err instanceof Error
          ? err.message
          : bn
            ? 'ভেরিফিকেশন জমা দেওয়া যায়নি। আবার চেষ্টা করুন।'
            : 'Could not submit verification selfie. Please try again.'
      );
    } finally {
      if (mountedRef.current) {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="panel-enter w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
              <Camera className="h-4 w-4 text-violet-500" />
              {bn ? 'লাইভ ক্যামেরা জেন্ডার ভেরিফিকেশন' : 'Live Camera Gender Verification'}
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
              {bn
                ? 'গ্যালারি আপলোড নয়—শুধু লাইভ সেলফি নেওয়া হবে এবং এটি কেবল অ্যাডমিন নিরাপদে যাচাই করবেন।'
                : 'Live camera capture only (no gallery uploads). Stored privately and visible strictly to Platform Admins.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              clearCapturedMedia();
              onClose();
            }}
            aria-label="Close live verification dialog"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 flex items-center justify-center">
          {cameraState === 'captured' && capturedUrl ? (
            <img src={capturedUrl} alt="Live verification preview" className="h-full w-full object-cover" />
          ) : (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-full w-full object-cover -scale-x-100"
            />
          )}

          {cameraState === 'ready' && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between p-3">
              <span className="rounded-md bg-black/65 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
                {bn ? 'আলোতে মুখ ফ্রেমের মাঝে রাখুন' : 'Center your face clearly inside frame'}
              </span>
              <div className="h-44 w-36 rounded-full border-2 border-dashed border-violet-400/75" />
              <span className="text-[10px] text-white/80 bg-black/55 px-2 py-0.5 rounded">
                {bn ? 'সরাসরি ক্যামেরা সক্রিয়' : 'Live front camera active'}
              </span>
            </div>
          )}

          {cameraState === 'captured' && capturedAtText && (
            <div className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-lg bg-emerald-600/90 px-2.5 py-1 text-[10px] font-semibold text-white">
              {bn ? `তোলা হয়েছে · ${capturedAtText}` : `Captured live · ${capturedAtText}`}
            </div>
          )}

          {cameraState === 'starting' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/80 text-white text-xs gap-2">
              <span className="h-6 w-6 animate-spin rounded-full border-2 border-violet-400 border-t-transparent" />
              <span>{bn ? 'ক্যামেরা চালু হচ্ছে...' : 'Starting front camera...'}</span>
            </div>
          )}

          {cameraState === 'error' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/90 p-5 text-center text-xs text-rose-300 gap-3">
              <ShieldAlert className="h-7 w-7 text-rose-400" />
              <p>{cameraError}</p>
              <button
                type="button"
                onClick={() => void startCamera()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {bn ? 'আবার চেষ্টা করুন' : 'Retry Camera'}
              </button>
            </div>
          )}
        </div>

        {cameraError && cameraState !== 'error' && (
          <p className="text-xs text-rose-600 dark:text-rose-400">{cameraError}</p>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2">
          {cameraState === 'captured' ? (
            <>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void startCamera()}
                className="btn-press inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 disabled:opacity-50"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {bn ? 'আবার তুলুন' : 'Retake'}
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleSubmit()}
                className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {submitting
                  ? bn
                    ? 'জমা হচ্ছে...'
                    : 'Submitting...'
                  : bn
                    ? 'প্রাইভেট রিভিউয়ের জন্য জমা দিন'
                    : 'Submit for Private Review'}
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={cameraState !== 'ready'}
              onClick={handleCapture}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
            >
              <Camera className="h-3.5 w-3.5" />
              {bn ? 'লাইভ সেলফি তুলুন' : 'Capture Live Selfie'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
