import { useCallback, useEffect, useRef, useState } from "react";
import { TRANSLATIONS, type AppLocale } from "@/lib/translations";
import { localizedVoiceError } from "@/lib/voice";

const PREFERRED_MIME_TYPES = [
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/mp4",
  "audio/ogg;codecs=opus",
  "audio/ogg",
];

function pickSupportedMimeType(): string {
  if (typeof window === "undefined" || typeof MediaRecorder === "undefined") {
    return "";
  }
  for (const candidate of PREFERRED_MIME_TYPES) {
    if (
      typeof MediaRecorder.isTypeSupported === "function" &&
      MediaRecorder.isTypeSupported(candidate)
    ) {
      return candidate;
    }
  }
  return "";
}

function blobToDataUrl(blob: Blob, readErrorMessage: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error(readErrorMessage));
    };
    reader.onerror = () => reject(new Error(readErrorMessage));
    reader.readAsDataURL(blob);
  });
}

export function useVoiceRecorder({
  maxDurationMs = 20_000,
  locale = "ar",
  onRecorded,
  onError,
}: {
  maxDurationMs?: number;
  locale?: AppLocale;
  onRecorded: (dataUrl: string) => void | Promise<void>;
  onError?: (message: string) => void;
}) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const stopTimeoutRef = useRef<number | null>(null);
  const cancelledRef = useRef(false);

  const cleanup = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (stopTimeoutRef.current !== null) {
      window.clearTimeout(stopTimeoutRef.current);
      stopTimeoutRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    mediaRecorderRef.current = null;
    setRecording(false);
    setSeconds(0);
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const stop = useCallback(() => {
    cancelledRef.current = false;
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
    } else {
      cleanup();
    }
  }, [cleanup]);

  const cancel = useCallback(() => {
    cancelledRef.current = true;
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.stop();
    } else {
      cleanup();
    }
  }, [cleanup]);

  const start = useCallback(async () => {
    const copy = TRANSLATIONS[locale];
    if (recording) {
      stop();
      return;
    }
    if (
      typeof window === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      onError?.(localizedVoiceError(locale, "unsupported"));
      return;
    }

    try {
      cancelledRef.current = false;
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mimeType = pickSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const wasCancelled = cancelledRef.current;
        const resolvedMime = (recorder.mimeType || mimeType || "audio/webm").split(";")[0]!;
        const blob = new Blob(chunksRef.current, { type: resolvedMime });
        cleanup();
        if (wasCancelled || blob.size < 256) return;
        void blobToDataUrl(blob, copy.micCaptureFailed)
          .then((dataUrl) => onRecorded(dataUrl))
          .catch((err) => {
            onError?.(err instanceof Error ? err.message : copy.micCaptureFailed);
          });
      };

      recorder.start();
      setRecording(true);
      setSeconds(0);
      timerRef.current = window.setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
      stopTimeoutRef.current = window.setTimeout(() => {
        stop();
      }, maxDurationMs);
    } catch (err) {
      cleanup();
      const errName = err instanceof Error ? err.name : "";
      if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
        onError?.(localizedVoiceError(locale, "audio-capture"));
      } else if (errName === "NotReadableError" || errName === "TrackStartError") {
        onError?.(copy.micCaptureFailed);
      } else {
        onError?.(localizedVoiceError(locale, "not-allowed"));
      }
    }
  }, [recording, stop, cleanup, maxDurationMs, onRecorded, onError, locale]);

  const supported =
    typeof window !== "undefined" &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== "undefined";

  return {
    recording,
    seconds,
    supported,
    start,
    stop,
    cancel,
  };
}
