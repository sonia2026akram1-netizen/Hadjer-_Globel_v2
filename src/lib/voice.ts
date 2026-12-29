export type VoiceLocale = "ar" | "fr" | "en" | "tr" | "zh";

export const VOICE_MUTED_STORAGE_KEY = "hadjer_mall_voice_muted";
const VOICE_MUTE_EVENT = "hadjer-voice-mute-change";

export const VOICE_LANG_MAP: Record<VoiceLocale, readonly string[]> = {
  ar: ["ar-DZ", "ar-SA", "ar"],
  fr: ["fr-FR", "fr"],
  en: ["en-US", "en-GB", "en"],
  tr: ["tr-TR", "tr"],
  zh: ["zh-CN", "zh"],
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type SpeechRecognitionEventLike = {
  results: ArrayLike<{
    isFinal?: boolean;
    0?: { transcript?: string };
  }>;
};

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance !== "undefined"
  );
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function isVoiceMuted(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(VOICE_MUTED_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setVoiceMuted(muted: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(VOICE_MUTED_STORAGE_KEY, muted ? "1" : "0");
  } catch {
    // Ignore storage quota/privacy mode errors
  }
  if (muted) {
    stopSpeaking();
  }
  window.dispatchEvent(new CustomEvent(VOICE_MUTE_EVENT, { detail: { muted } }));
}

export function subscribeVoiceMute(listener: (muted: boolean) => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => listener(isVoiceMuted());
  window.addEventListener(VOICE_MUTE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(VOICE_MUTE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function stopSpeaking(): void {
  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech synthesis cancellation errors
  }
}

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: VoiceLocale,
): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;
  const preferred = VOICE_LANG_MAP[lang];
  for (const tag of preferred) {
    const exact = voices.find((v) => v.lang.toLowerCase() === tag.toLowerCase());
    if (exact) return exact;
  }
  const base = lang.toLowerCase();
  const prefixMatch = voices.find((v) => v.lang.toLowerCase().startsWith(base));
  return prefixMatch ?? null;
}

export function speak(text: string, lang: VoiceLocale): boolean {
  const cleaned = text.trim();
  if (!cleaned || !isSpeechSynthesisSupported() || isVoiceMuted()) return false;

  try {
    stopSpeaking();
    const utterance = new window.SpeechSynthesisUtterance(cleaned);
    const preferredTags = VOICE_LANG_MAP[lang];
    utterance.lang = preferredTags[0] ?? "ar-DZ";
    utterance.rate = 0.96;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const best = pickBestVoice(voices, lang);
    if (best) {
      utterance.voice = best;
      utterance.lang = best.lang;
    }

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

let sharedConfirmAudioCtx: AudioContext | null = null;

/**
 * Plays a very short confirmation tone synchronously inside a user tap/click handler
 * using Web Audio API (no external sound files) so mobile devices give immediate feedback.
 */
export function playVoiceConfirmTone(muted: boolean): void {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedConfirmAudioCtx || sharedConfirmAudioCtx.state === "closed") {
      sharedConfirmAudioCtx = new AudioCtx();
    }
    const ctx = sharedConfirmAudioCtx;
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";

    if (muted) {
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.085);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } else {
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(880, now + 0.055);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    }
  } catch {
    // Ignore Web Audio restrictions in unsupported browsers
  }
}

export function announceVoiceEnabled(lang: VoiceLocale, onUnavailable?: () => void): () => void {
  if (!isSpeechSynthesisSupported() || isVoiceMuted()) {
    onUnavailable?.();
    return () => {};
  }

  const phrase =
    lang === "fr"
      ? "Son activé"
      : lang === "en"
        ? "Sound enabled"
        : lang === "tr"
          ? "Ses açıldı"
          : lang === "zh"
            ? "语音已开启"
            : "تم تشغيل الصوت";

  let cancelled = false;
  let handled = false;
  let timer: number | null = null;

  const cleanup = () => {
    if (timer !== null) {
      window.clearTimeout(timer);
      timer = null;
    }
    try {
      window.speechSynthesis.removeEventListener?.("voiceschanged", handleVoicesChanged);
    } catch {
      // ignore
    }
  };

  const triggerUnavailable = () => {
    if (cancelled || handled || isVoiceMuted()) return;
    handled = true;
    cleanup();
    onUnavailable?.();
  };

  const speakNow = (voices: SpeechSynthesisVoice[]) => {
    if (cancelled || handled || isVoiceMuted()) return;
    handled = true;
    cleanup();
    try {
      window.speechSynthesis.cancel();
      const utterance = new window.SpeechSynthesisUtterance(phrase);
      const preferredTags = VOICE_LANG_MAP[lang];
      utterance.lang = preferredTags[0] ?? "ar-DZ";
      utterance.rate = 0.96;
      utterance.pitch = 1;

      const best = pickBestVoice(voices, lang) ?? pickBestVoice(voices, "ar");
      if (best) {
        utterance.voice = best;
        utterance.lang = best.lang;
      }

      utterance.onerror = (event) => {
        const errCode = (event as { error?: string }).error;
        if (errCode === "canceled" || errCode === "interrupted" || cancelled || isVoiceMuted()) {
          return;
        }
        onUnavailable?.();
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      onUnavailable?.();
    }
  };

  const handleVoicesChanged = () => {
    if (cancelled || handled) return;
    const updatedVoices = window.speechSynthesis.getVoices();
    if (updatedVoices.length > 0) {
      speakNow(updatedVoices);
    }
  };

  const initialVoices = window.speechSynthesis.getVoices();
  if (initialVoices.length > 0) {
    speakNow(initialVoices);
  } else {
    try {
      window.speechSynthesis.addEventListener?.("voiceschanged", handleVoicesChanged);
    } catch {
      // ignore
    }
    timer = window.setTimeout(() => {
      const delayedVoices = window.speechSynthesis.getVoices();
      if (delayedVoices.length > 0) {
        speakNow(delayedVoices);
      } else {
        triggerUnavailable();
      }
    }, 650);
  }

  return () => {
    cancelled = true;
    cleanup();
  };
}

export function isInsideIframe(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function localizedVoiceError(lang: VoiceLocale, code?: string): string {
  const inIframe = isInsideIframe();

  if (code === "not-allowed" || code === "service-not-allowed") {
    const base =
      lang === "fr"
        ? "Autorisation du microphone refusée. Autorisez le microphone dans les paramètres du site puis réessayez."
        : lang === "en"
          ? "Microphone permission was denied. Allow microphone access in site settings and try again."
          : lang === "tr"
            ? "Mikrofon izni reddedildi. Site ayarlarından mikrofon iznini açıp tekrar deneyin."
            : lang === "zh"
              ? "麦克风权限被拒绝。请在网站设置中允许使用麦克风后重试。"
              : "تم رفض صلاحية الميكروفون. اسمح للمتصفح باستخدام الميكروفون من إعدادات الموقع ثم أعد المحاولة.";
    if (!inIframe) return base;
    const iframeHint =
      lang === "fr"
        ? "Si vous testez dans l'aperçu, ouvrez le lien publié (Vercel) car l'aperçu peut bloquer le microphone."
        : lang === "en"
          ? "If you are testing inside the preview frame, try the deployed Vercel link because the preview may block the microphone."
          : lang === "tr"
            ? "Önizleme içinde test ediyorsanız yayınlanan Vercel bağlantısını deneyin; önizleme mikrofonu engelleyebilir."
            : lang === "zh"
              ? "如在预览窗口中测试，请改用已发布的 Vercel 链接，预览窗口可能会拦截麦克风。"
              : "إذا كنت تجرب داخل المعاينة، جرّب على الرابط المنشور Vercel لأن المعاينة قد تحجب الميكروفون.";
    return `${base}\n${iframeHint}`;
  }

  if (code === "no-speech") {
    return lang === "fr"
      ? "Aucune voix détectée. Appuyez sur le micro et parlez clairement."
      : lang === "en"
        ? "No speech detected. Tap the microphone and speak clearly."
        : lang === "tr"
          ? "Ses algılanmadı. Mikrofona dokunup net bir şekilde konuşun."
          : lang === "zh"
            ? "未检测到声音，请点击麦克风并清晰说话。"
            : "لم نسمع صوتاً، اضغط الميكروفون وتحدث بوضوح.";
  }

  if (code === "audio-capture") {
    return lang === "fr"
      ? "Aucun microphone détecté sur cet appareil."
      : lang === "en"
        ? "No microphone was found on this device."
        : lang === "tr"
          ? "Bu cihazda mikrofon bulunamadı."
          : lang === "zh"
            ? "在此设备上未找到麦克风。"
            : "لم يتم العثور على ميكروفون في الجهاز.";
  }

  if (code === "network") {
    return lang === "fr"
      ? "Impossible de joindre le service vocal. Vérifiez votre connexion puis réessayez."
      : lang === "en"
        ? "Could not reach the speech recognition service. Check your connection and try again."
        : lang === "tr"
          ? "Ses tanıma hizmetine bağlanılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin."
          : lang === "zh"
            ? "无法连接语音识别服务，请检查网络后重试。"
            : "تعذر الاتصال بخدمة التعرّف الصوتي. تحقق من اتصال الإنترنت ثم أعد المحاولة.";
  }

  if (code === "aborted") {
    return lang === "fr"
      ? "La recherche vocale a été interrompue avant la fin."
      : lang === "en"
        ? "Voice search was stopped before finishing."
        : lang === "tr"
          ? "Sesli arama tamamlanmadan durduruldu."
          : lang === "zh"
            ? "语音搜索在完成前被中断。"
            : "تم إيقاف البحث الصوتي قبل اكتماله.";
  }

  return lang === "fr"
    ? "Ce navigateur ne prend pas en charge la recherche vocale."
    : lang === "en"
      ? "This browser does not support voice search."
      : lang === "tr"
        ? "Bu tarayıcı sesli aramayı desteklemiyor."
        : lang === "zh"
          ? "当前浏览器不支持语音搜索。"
          : "هذا المتصفح لا يدعم البحث الصوتي. يمكنك استخدام الكتابة أو البحث بالصورة.";
}

export function listen(
  lang: VoiceLocale,
  onResult: (transcript: string, isFinal: boolean) => void,
  onError?: (message: string) => void,
  onEnd?: (info: { hadError: boolean; hadResult: boolean }) => void,
): { stop: () => void; supported: boolean } {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    onError?.(localizedVoiceError(lang, "unsupported"));
    return { stop: () => {}, supported: false };
  }

  let recognition: SpeechRecognitionLike;
  let hadError = false;
  let hadResult = false;
  let stoppedByUser = false;

  try {
    recognition = new Ctor();
    recognition.lang = VOICE_LANG_MAP[lang][0] ?? "ar-DZ";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      let combined = "";
      let isFinal = false;
      for (let i = 0; i < event.results.length; i += 1) {
        const res = event.results[i];
        const part = res?.[0]?.transcript ?? "";
        combined += part;
        if (res?.isFinal) isFinal = true;
      }
      const trimmed = combined.trim();
      if (trimmed) {
        hadResult = true;
        onResult(trimmed, isFinal);
      }
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted" && stoppedByUser) return;
      hadError = true;
      onError?.(localizedVoiceError(lang, event.error));
    };

    recognition.onend = () => {
      // Never clear any error here; only report completion so UI resets listening state cleanly.
      onEnd?.({ hadError, hadResult });
    };

    recognition.start();
  } catch (err) {
    const errName = err instanceof Error ? err.name : "";
    const code =
      errName === "NotAllowedError" || errName === "SecurityError" ? "not-allowed" : "unsupported";
    onError?.(localizedVoiceError(lang, code));
    return { stop: () => {}, supported: false };
  }

  return {
    supported: true,
    stop: () => {
      stoppedByUser = true;
      try {
        recognition.stop();
      } catch {
        // Ignore stop errors if recognition already ended
      }
    },
  };
}
