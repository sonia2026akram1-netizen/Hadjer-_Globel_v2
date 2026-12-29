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

function localizedRecognitionError(lang: VoiceLocale, code?: string): string {
  if (code === "not-allowed" || code === "service-not-allowed") {
    return lang === "fr"
      ? "Veuillez autoriser l'accès au microphone."
      : lang === "en"
        ? "Please allow microphone access."
        : lang === "tr"
          ? "Lütfen mikrofon erişimine izin verin."
          : lang === "zh"
            ? "请允许使用麦克风。"
            : "يرجى السماح باستخدام الميكروفون.";
  }
  if (code === "no-speech") {
    return lang === "fr"
      ? "Aucune voix détectée, réessayez."
      : lang === "en"
        ? "No speech detected, please try again."
        : lang === "tr"
          ? "Ses algılanmadı, lütfen tekrar deneyin."
          : lang === "zh"
            ? "未检测到语音，请重试。"
            : "لم يُلتقط أي صوت، حاول مجدداً.";
  }
  return lang === "fr"
    ? "La reconnaissance vocale n'est pas disponible sur ce navigateur."
    : lang === "en"
      ? "Voice recognition is unavailable in this browser."
      : lang === "tr"
        ? "Bu tarayıcıda sesli tanıma kullanılamıyor."
        : lang === "zh"
          ? "当前浏览器不支持语音识别。"
          : "التعرّف على الصوت غير متاح حالياً في هذا المتصفح.";
}

export function listen(
  lang: VoiceLocale,
  onResult: (transcript: string, isFinal: boolean) => void,
  onError?: (message: string) => void,
): { stop: () => void; supported: boolean } {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    onError?.(localizedRecognitionError(lang));
    return { stop: () => {}, supported: false };
  }

  let recognition: SpeechRecognitionLike;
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
        onResult(trimmed, isFinal);
      }
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted") return;
      onError?.(localizedRecognitionError(lang, event.error));
    };

    recognition.start();
  } catch {
    onError?.(localizedRecognitionError(lang));
    return { stop: () => {}, supported: false };
  }

  return {
    supported: true,
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // Ignore stop errors if recognition already ended
      }
    },
  };
}
