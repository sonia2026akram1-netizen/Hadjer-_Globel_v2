import { Camera, LoaderCircle, RefreshCw, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { canvasToCompressedFile, formatBytesCompact } from "@/lib/image-compress";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

const CAMERA_COPY = {
  ar: {
    title: "التقاط صورة حية للمنتج",
    desc: "تُضغط الصورة تلقائياً بصيغة خفيفة عالية الجودة قبل الرفع لتسريع تصفح المتجر.",
    unsupported: "المتصفح الحالي لا يدعم البث المباشر للكاميرا — استخدم خيار كاميرا الهاتف أدناه.",
    denied: "تعذر الوصول إلى الكاميرا. اسمح بالصلاحية أو استخدم زر كاميرا الجهاز.",
    notReady: "الكاميرا ليست جاهزة بعد، انتظر لحظة وحاول مجدداً.",
    processErr: "تعذر معالجة الصورة",
    captureErr: "تعذر التقاط الصورة",
    openPhoneCam: "فتح كاميرا الهاتف مباشرة",
    switchCam: "تبديل الكاميرا",
    captureBtn: "التقاط وضغط",
    closeAria: "إغلاق الكاميرا",
  },
  fr: {
    title: "Prendre une photo en direct",
    desc: "L'image est compressée automatiquement en haute qualité avant l'envoi.",
    unsupported:
      "La caméra en direct n'est pas supportée ici — utilisez l'option appareil photo ci-dessous.",
    denied: "Accès caméra refusé. Autorisez l'accès ou utilisez l'appareil photo du téléphone.",
    notReady: "Caméra en cours d'initialisation, veuillez patienter.",
    processErr: "Erreur de traitement",
    captureErr: "Échec de la capture",
    openPhoneCam: "Ouvrir la caméra du téléphone",
    switchCam: "Changer caméra",
    captureBtn: "Capturer",
    closeAria: "Fermer la caméra",
  },
  en: {
    title: "Capture Live Product Photo",
    desc: "Photos are automatically compressed in high quality before upload for fast loading.",
    unsupported: "Live camera stream is unsupported here — use your phone camera option below.",
    denied: "Camera access denied. Grant permission or use your device camera picker.",
    notReady: "Camera isn't ready yet, wait a moment and try again.",
    processErr: "Unable to process photo",
    captureErr: "Unable to capture photo",
    openPhoneCam: "Open device camera",
    switchCam: "Flip camera",
    captureBtn: "Capture photo",
    closeAria: "Close camera",
  },
  tr: {
    title: "Canlı Ürün Fotoğrafı Çek",
    desc: "Görseller hızlı yükleme için yüklemeden önce yüksek kalitede otomatik sıkıştırılır.",
    unsupported:
      "Burada canlı kamera akışı desteklenmiyor — aşağıdaki cihaz kamerası seçeneğini kullanın.",
    denied: "Kamera izni reddedildi. İzin verin veya cihaz kamerasını kullanın.",
    notReady: "Kamera henüz hazır değil, bir saniye bekleyip tekrar deneyin.",
    processErr: "Fotoğraf işlenemedi",
    captureErr: "Fotoğraf çekilemedi",
    openPhoneCam: "Telefon kamerasını aç",
    switchCam: "Kamerayı değiştir",
    captureBtn: "Fotoğraf çek",
    closeAria: "Kamerayı kapat",
  },
  zh: {
    title: "现场拍摄商品照片",
    desc: "上传前会自动以高清轻量格式压缩照片，以加快浏览速度。",
    unsupported: "当前环境不支持实时相机流，请使用下方的手机相机选项。",
    denied: "无法访问相机。请授予权限或使用设备相机选择照片。",
    notReady: "相机尚未就绪，请稍候再试。",
    processErr: "无法处理图片",
    captureErr: "无法拍摄照片",
    openPhoneCam: "打开手机相机",
    switchCam: "切换镜头",
    captureBtn: "拍照并压缩",
    closeAria: "关闭相机",
  },
} as const;

export function CameraCaptureDialog({
  open,
  onOpenChange,
  onCapture,
  onFallbackToFileInput,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCapture: (file: File, info: string) => void;
  onFallbackToFileInput: () => void;
}) {
  const { dir, locale } = useLanguage();
  const copy = CAMERA_COPY[locale];

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<"environment" | "user">("environment");
  const [starting, setStarting] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [error, setError] = useState("");

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(
    async (mode: "environment" | "user") => {
      stopStream();
      setError("");
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setError(copy.unsupported);
        return;
      }
      setStarting(true);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: mode },
            width: { ideal: 1280 },
            height: { ideal: 1280 },
          },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
      } catch {
        setError(copy.denied);
      } finally {
        setStarting(false);
      }
    },
    [stopStream, copy.denied, copy.unsupported],
  );

  useEffect(() => {
    if (open) {
      void startCamera(facingMode);
    } else {
      stopStream();
      setError("");
    }
    return () => stopStream();
  }, [open, facingMode, startCamera, stopStream]);

  const handleCapture = async () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      setError(copy.notReady);
      return;
    }
    setCapturing(true);
    setError("");
    try {
      const maxDim = 1280;
      const largest = Math.max(video.videoWidth, video.videoHeight);
      const scale = largest > maxDim ? maxDim / largest : 1;
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
      canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error(copy.processErr);
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const file = await canvasToCompressedFile(canvas, "hadjer-camera", 0.82);
      const info = `${formatBytesCompact(file.size)}`;
      stopStream();
      onCapture(file, info);
      onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : copy.captureErr);
    } finally {
      setCapturing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="w-[95vw] max-w-md mx-auto overflow-x-hidden rounded-3xl border border-gold/50 bg-ink p-5 text-champagne"
        dir={dir}
      >
        <DialogHeader className="text-start">
          <DialogTitle className="flex items-center gap-2 text-lg text-gold">
            <Camera className="size-5" /> {copy.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-champagne/80">{copy.desc}</DialogDescription>
        </DialogHeader>

        <div className="relative mt-2 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gold/35 bg-black">
          <video ref={videoRef} autoPlay playsInline muted className="size-full object-cover" />
          {starting && (
            <div className="absolute inset-0 grid place-items-center bg-black/70">
              <LoaderCircle className="size-8 animate-spin text-gold" />
            </div>
          )}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 p-4 text-center text-xs text-champagne">
              <p className="leading-6">{error}</p>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  onOpenChange(false);
                  onFallbackToFileInput();
                }}
                className="rounded-full bg-gold text-ink hover:bg-champagne"
              >
                {copy.openPhoneCam}
              </Button>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setFacingMode((m) => (m === "environment" ? "user" : "environment"))}
            className="rounded-full border-gold/45 bg-transparent text-champagne hover:bg-white/10"
          >
            <RefreshCw className="size-3.5 text-gold" /> {copy.switchCam}
          </Button>
          <Button
            type="button"
            disabled={starting || capturing || Boolean(error)}
            onClick={() => void handleCapture()}
            className="h-10 rounded-full bg-gold px-6 font-bold text-ink hover:bg-champagne"
          >
            {capturing ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <>
                <Camera className="size-4" /> {copy.captureBtn}
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={copy.closeAria}
            onClick={() => onOpenChange(false)}
            className="rounded-full text-champagne hover:bg-white/10"
          >
            <X className="size-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
