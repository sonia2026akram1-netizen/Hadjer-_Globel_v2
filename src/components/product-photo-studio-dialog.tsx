import { useServerFn } from "@tanstack/react-start";
import { Check, ImagePlus, LoaderCircle, RotateCcw, Sparkles, Sun, Layers } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { suggestPhotoStudioPresetWithGemini } from "@/lib/ai-marketing.functions";
import { canvasToCompressedFile, formatBytesCompact } from "@/lib/image-compress";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

export type StudioPresetId = "marble" | "beige" | "boutique" | "royal_gold";

type StudioPreset = {
  id: StudioPresetId;
  label: string;
  subtitle: string;
  swatch: string;
  isDark: boolean;
  supportsMultiply: boolean;
};

export const STUDIO_PRESETS: StudioPreset[] = [
  {
    id: "marble",
    label: "خلفية رخامية فخمة",
    subtitle: "رخام عاجي بعروق ذهبية",
    swatch: "linear-gradient(135deg, #f8f6f2 0%, #e7dfd3 48%, #c6a15b 52%, #f4f1eb 100%)",
    isDark: false,
    supportsMultiply: true,
  },
  {
    id: "beige",
    label: "خلفية استوديو بيج ناعم",
    subtitle: "إضاءة استوديو دافئة ناعمة",
    swatch: "linear-gradient(160deg, #f4ece0 0%, #e2d1b9 55%, #cdb696 100%)",
    isDark: false,
    supportsMultiply: true,
  },
  {
    id: "boutique",
    label: "خلفية ديكور بوتيك عصري",
    subtitle: "قوس معماري ومنصة حجرية",
    swatch: "linear-gradient(160deg, #eee8de 0%, #d8cdbc 50%, #9f8a6b 100%)",
    isDark: false,
    supportsMultiply: true,
  },
  {
    id: "royal_gold",
    label: "خلفية ذهبية ملكية",
    subtitle: "أسود فحمي مع توهج ذهبي",
    swatch: "linear-gradient(145deg, #12100d 0%, #2c2419 48%, #c6a15b 100%)",
    isDark: true,
    supportsMultiply: false,
  },
];

const CANVAS_SIZE = 1080;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawMarbleBackground(ctx: CanvasRenderingContext2D, size: number) {
  const baseGrad = ctx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, "#FAF8F4");
  baseGrad.addColorStop(0.5, "#EFEAE1");
  baseGrad.addColorStop(1, "#E5DDD0");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  // Soft studio spotlight
  const glow = ctx.createRadialGradient(
    size * 0.52,
    size * 0.34,
    size * 0.08,
    size * 0.5,
    size * 0.45,
    size * 0.72,
  );
  glow.addColorStop(0, "rgba(255, 255, 255, 0.92)");
  glow.addColorStop(0.65, "rgba(255, 250, 240, 0.25)");
  glow.addColorStop(1, "rgba(182, 166, 140, 0.22)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);

  // Organic grey and gold marble veins
  const drawVein = (points: Array<[number, number]>, color: string, width: number, blur = 0) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (blur > 0) ctx.filter = `blur(${blur}px)`;
    ctx.beginPath();
    points.forEach(([px, py], i) => {
      if (i === 0) ctx.moveTo(px * size, py * size);
      else {
        const prev = points[i - 1]!;
        const cx = ((prev[0] + px) / 2) * size;
        const cy = ((prev[1] + py) / 2) * size;
        ctx.quadraticCurveTo(prev[0] * size, prev[1] * size, cx, cy);
      }
    });
    const last = points[points.length - 1]!;
    ctx.lineTo(last[0] * size, last[1] * size);
    ctx.stroke();
    ctx.restore();
  };

  drawVein(
    [
      [-0.05, 0.2],
      [0.2, 0.14],
      [0.42, 0.3],
      [0.72, 0.19],
      [1.06, 0.08],
    ],
    "rgba(155, 144, 128, 0.22)",
    14,
    6,
  );
  drawVein(
    [
      [0.02, 0.72],
      [0.26, 0.54],
      [0.54, 0.62],
      [0.82, 0.42],
      [1.05, 0.5],
    ],
    "rgba(148, 138, 124, 0.26)",
    10,
    4,
  );
  drawVein(
    [
      [-0.02, 0.32],
      [0.18, 0.24],
      [0.36, 0.38],
      [0.6, 0.26],
      [0.88, 0.12],
    ],
    "rgba(198, 161, 91, 0.42)",
    3.5,
  );
  drawVein(
    [
      [0.1, 0.92],
      [0.35, 0.78],
      [0.62, 0.85],
      [0.95, 0.66],
    ],
    "rgba(198, 161, 91, 0.34)",
    3,
  );

  // Polished marble floor horizon
  const horizonY = size * 0.76;
  const floorGrad = ctx.createLinearGradient(0, horizonY, 0, size);
  floorGrad.addColorStop(0, "rgba(255, 253, 248, 0.88)");
  floorGrad.addColorStop(0.25, "rgba(232, 224, 211, 0.72)");
  floorGrad.addColorStop(1, "rgba(209, 198, 181, 0.86)");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, horizonY, size, size - horizonY);

  // Hairline gold horizon trim
  ctx.fillStyle = "rgba(198, 161, 91, 0.45)";
  ctx.fillRect(0, horizonY, size, 2.5);
}

function drawBeigeStudioBackground(ctx: CanvasRenderingContext2D, size: number) {
  const wallGrad = ctx.createLinearGradient(0, 0, 0, size);
  wallGrad.addColorStop(0, "#F5EFE5");
  wallGrad.addColorStop(0.68, "#E7DAC6");
  wallGrad.addColorStop(0.77, "#D9C7AC");
  wallGrad.addColorStop(1, "#CBB597");
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, size, size);

  // Soft recessed cyclorama arch
  ctx.save();
  const archW = size * 0.74;
  const archH = size * 0.76;
  const archX = (size - archW) / 2;
  const archY = size * 0.08;
  ctx.beginPath();
  ctx.arc(size / 2, archY + archW / 2, archW / 2, Math.PI, 0, false);
  ctx.lineTo(archX + archW, archY + archH);
  ctx.lineTo(archX, archY + archH);
  ctx.closePath();
  const archGrad = ctx.createLinearGradient(0, archY, 0, archY + archH);
  archGrad.addColorStop(0, "rgba(255, 251, 244, 0.72)");
  archGrad.addColorStop(0.65, "rgba(241, 230, 213, 0.42)");
  archGrad.addColorStop(1, "rgba(210, 191, 164, 0.25)");
  ctx.fillStyle = archGrad;
  ctx.fill();
  ctx.strokeStyle = "rgba(198, 161, 91, 0.28)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Warm diagonal daylight shaft
  ctx.save();
  const sun = ctx.createLinearGradient(size * 0.85, 0, size * 0.25, size * 0.9);
  sun.addColorStop(0, "rgba(255, 248, 232, 0.45)");
  sun.addColorStop(0.5, "rgba(255, 246, 226, 0.14)");
  sun.addColorStop(1, "rgba(255, 246, 226, 0)");
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.moveTo(size * 0.65, 0);
  ctx.lineTo(size, 0);
  ctx.lineTo(size * 0.72, size);
  ctx.lineTo(size * 0.15, size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Soft studio plinth
  const plinthY = size * 0.8;
  const plinthGrad = ctx.createRadialGradient(
    size * 0.5,
    plinthY + 12,
    size * 0.08,
    size * 0.5,
    plinthY + 25,
    size * 0.42,
  );
  plinthGrad.addColorStop(0, "rgba(250, 244, 234, 0.95)");
  plinthGrad.addColorStop(1, "rgba(205, 185, 155, 0.55)");
  ctx.fillStyle = plinthGrad;
  ctx.beginPath();
  ctx.ellipse(size * 0.5, plinthY + 28, size * 0.36, size * 0.075, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBoutiqueBackground(ctx: CanvasRenderingContext2D, size: number) {
  const wallGrad = ctx.createLinearGradient(0, 0, size, size);
  wallGrad.addColorStop(0, "#EDE6DB");
  wallGrad.addColorStop(0.55, "#DDD2C2");
  wallGrad.addColorStop(1, "#C9BAA4");
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, size, size);

  // Architectural wall paneling (vertical fluted lines on sides)
  ctx.save();
  ctx.strokeStyle = "rgba(120, 102, 78, 0.12)";
  ctx.lineWidth = 2;
  for (let x = 28; x < size * 0.2; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size * 0.78);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(size - x, 0);
    ctx.lineTo(size - x, size * 0.78);
    ctx.stroke();
  }
  ctx.restore();

  // Warm ambient boutique top light
  const lampGlow = ctx.createRadialGradient(
    size * 0.5,
    size * 0.06,
    20,
    size * 0.5,
    size * 0.26,
    size * 0.62,
  );
  lampGlow.addColorStop(0, "rgba(255, 244, 214, 0.8)");
  lampGlow.addColorStop(0.5, "rgba(255, 241, 206, 0.22)");
  lampGlow.addColorStop(1, "rgba(255, 241, 206, 0)");
  ctx.fillStyle = lampGlow;
  ctx.fillRect(0, 0, size, size);

  // Center boutique alcove
  const alcoveW = size * 0.66;
  const alcoveX = (size - alcoveW) / 2;
  const alcoveY = size * 0.1;
  ctx.save();
  ctx.beginPath();
  ctx.arc(size / 2, alcoveY + alcoveW / 2, alcoveW / 2, Math.PI, 0, false);
  ctx.lineTo(alcoveX + alcoveW, size * 0.8);
  ctx.lineTo(alcoveX, size * 0.8);
  ctx.closePath();
  const alcoveGrad = ctx.createLinearGradient(0, alcoveY, 0, size * 0.8);
  alcoveGrad.addColorStop(0, "#F9F4EB");
  alcoveGrad.addColorStop(0.65, "#EFE7DA");
  alcoveGrad.addColorStop(1, "#DED2BF");
  ctx.fillStyle = alcoveGrad;
  ctx.fill();
  ctx.strokeStyle = "#C6A15B";
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.55;
  ctx.stroke();
  ctx.restore();

  // Floor & stone pedestal base
  const floorGrad = ctx.createLinearGradient(0, size * 0.78, 0, size);
  floorGrad.addColorStop(0, "#D3C5B0");
  floorGrad.addColorStop(1, "#A8957B");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, size * 0.78, size, size * 0.22);

  // Raised travertine pedestal
  const pedX = size * 0.14;
  const pedY = size * 0.81;
  const pedW = size * 0.72;
  const pedH = size * 0.19;
  const pedGrad = ctx.createLinearGradient(pedX, pedY, pedX + pedW, pedY + pedH);
  pedGrad.addColorStop(0, "#F6F0E6");
  pedGrad.addColorStop(0.5, "#E8DEC9");
  pedGrad.addColorStop(1, "#CEBEA5");
  drawRoundedRect(ctx, pedX, pedY, pedW, pedH, 16);
  ctx.fillStyle = pedGrad;
  ctx.fill();
  ctx.strokeStyle = "rgba(198, 161, 91, 0.5)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

function drawRoyalGoldBackground(ctx: CanvasRenderingContext2D, size: number) {
  const bg = ctx.createRadialGradient(
    size * 0.5,
    size * 0.34,
    size * 0.06,
    size * 0.5,
    size * 0.5,
    size * 0.8,
  );
  bg.addColorStop(0, "#3D311E");
  bg.addColorStop(0.42, "#201A12");
  bg.addColorStop(0.85, "#110E0B");
  bg.addColorStop(1, "#0B0907");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Golden halo behind product
  const halo = ctx.createRadialGradient(
    size * 0.5,
    size * 0.44,
    size * 0.05,
    size * 0.5,
    size * 0.44,
    size * 0.48,
  );
  halo.addColorStop(0, "rgba(217, 180, 106, 0.38)");
  halo.addColorStop(0.55, "rgba(198, 161, 91, 0.12)");
  halo.addColorStop(1, "rgba(198, 161, 91, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // Subtle metallic rays
  ctx.save();
  const rayGrad = ctx.createLinearGradient(0, 0, size, size);
  rayGrad.addColorStop(0, "rgba(223, 195, 135, 0.12)");
  rayGrad.addColorStop(0.5, "rgba(223, 195, 135, 0)");
  ctx.fillStyle = rayGrad;
  ctx.beginPath();
  ctx.moveTo(size * 0.1, 0);
  ctx.lineTo(size * 0.38, 0);
  ctx.lineTo(size * 0.85, size);
  ctx.lineTo(size * 0.5, size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Dark gold pedestal line
  const shelfY = size * 0.78;
  const floorGrad = ctx.createLinearGradient(0, shelfY, 0, size);
  floorGrad.addColorStop(0, "#241D13");
  floorGrad.addColorStop(0.25, "#15110B");
  floorGrad.addColorStop(1, "#0B0907");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, shelfY, size, size - shelfY);

  const goldLine = ctx.createLinearGradient(size * 0.08, 0, size * 0.92, 0);
  goldLine.addColorStop(0, "rgba(198, 161, 91, 0)");
  goldLine.addColorStop(0.5, "rgba(223, 195, 135, 0.85)");
  goldLine.addColorStop(1, "rgba(198, 161, 91, 0)");
  ctx.fillStyle = goldLine;
  ctx.fillRect(0, shelfY, size, 3);

  // Subtle gold dust sparkles
  const specks = [
    [0.14, 0.18, 2.2],
    [0.24, 0.3, 1.5],
    [0.82, 0.2, 2.6],
    [0.76, 0.36, 1.8],
    [0.18, 0.58, 1.6],
    [0.88, 0.56, 2.0],
    [0.32, 0.14, 1.4],
    [0.68, 0.12, 1.9],
    [0.12, 0.74, 1.4],
    [0.86, 0.72, 1.6],
  ] as const;
  ctx.save();
  for (const [sx, sy, sr] of specks) {
    ctx.fillStyle = "rgba(232, 207, 152, 0.55)";
    ctx.beginPath();
    ctx.arc(sx * size, sy * size, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Outer luxury thin gold border
  ctx.save();
  drawRoundedRect(ctx, 28, 28, size - 56, size - 56, 24);
  ctx.strokeStyle = "rgba(217, 180, 106, 0.42)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawStudioBackground(ctx: CanvasRenderingContext2D, preset: StudioPresetId, size: number) {
  switch (preset) {
    case "marble":
      drawMarbleBackground(ctx, size);
      break;
    case "beige":
      drawBeigeStudioBackground(ctx, size);
      break;
    case "boutique":
      drawBoutiqueBackground(ctx, size);
      break;
    case "royal_gold":
      drawRoyalGoldBackground(ctx, size);
      break;
  }
}

export function ProductPhotoStudioDialog({
  open,
  onOpenChange,
  imageSrc,
  availableImages = [],
  productName,
  token,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  imageSrc: string;
  availableImages?: string[];
  productName?: string;
  token?: string | undefined;
  onSave: (file: File, info: string) => void;
}) {
  const suggestStudioFn = useServerFn(suggestPhotoStudioPresetWithGemini);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const localFileInputRef = useRef<HTMLInputElement | null>(null);
  const [preset, setPreset] = useState<StudioPresetId>("marble");
  const [brightness, setBrightness] = useState(105);
  const [contrast, setContrast] = useState(106);
  const [shadowIntensity, setShadowIntensity] = useState(55);
  const [scalePct, setScalePct] = useState(76);
  const [blendWhiteBg, setBlendWhiteBg] = useState(false);
  const [goldFrame, setGoldFrame] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedSrc, setSelectedSrc] = useState(imageSrc);
  const [localObjectUrl, setLocalObjectUrl] = useState<string | null>(null);
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);
  const [corsBlocked, setCorsBlocked] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [aiSuggesting, setAiSuggesting] = useState(false);
  const [aiTip, setAiTip] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setSelectedSrc(imageSrc || availableImages[0] || "");
    setLocalObjectUrl(null);
    setCorsBlocked(false);
    setLoadError("");
    setSaving(false);
    setAiTip(null);
  }, [open, imageSrc, availableImages]);

  useEffect(() => {
    return () => {
      if (localObjectUrl) URL.revokeObjectURL(localObjectUrl);
    };
  }, [localObjectUrl]);

  const activeSrc = localObjectUrl ?? selectedSrc;
  const activePreset = useMemo(
    () => STUDIO_PRESETS.find((item) => item.id === preset) ?? STUDIO_PRESETS[0]!,
    [preset],
  );

  // Load source image safely with CORS support so canvas export succeeds for same-origin and CORS-enabled photos.
  useEffect(() => {
    if (!open) return;
    if (!activeSrc) {
      setLoadedImage(null);
      setLoadingImage(false);
      return;
    }
    let cancelled = false;
    setLoadingImage(true);
    setCorsBlocked(false);
    setLoadError("");

    const img = new Image();
    const isLocal =
      activeSrc.startsWith("blob:") || activeSrc.startsWith("data:") || activeSrc.startsWith("/");
    if (!isLocal) img.crossOrigin = "anonymous";

    img.onload = () => {
      if (cancelled) return;
      setLoadedImage(img);
      setLoadingImage(false);
    };
    img.onerror = () => {
      if (cancelled) return;
      if (!isLocal) {
        setCorsBlocked(true);
      }
      setLoadedImage(null);
      setLoadingImage(false);
      setLoadError(
        "تعذر تعديل هذه الصورة الخارجية مباشرة بسبب حماية المصدر. اختر صورة من جهازك لإكمال التحسين.",
      );
    };
    img.src = activeSrc;

    return () => {
      cancelled = true;
    };
  }, [open, activeSrc]);

  const renderStudio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    drawStudioBackground(ctx, preset, CANVAS_SIZE);

    if (!loadedImage) return;

    const iw = loadedImage.naturalWidth || loadedImage.width || 1;
    const ih = loadedImage.naturalHeight || loadedImage.height || 1;
    const maxBox = CANVAS_SIZE * (scalePct / 100);
    const ratio = Math.min(maxBox / iw, maxBox / ih);
    const drawW = Math.round(iw * ratio);
    const drawH = Math.round(ih * ratio);
    const drawX = Math.round((CANVAS_SIZE - drawW) / 2);
    const drawY = Math.round((CANVAS_SIZE - drawH) / 2 - CANVAS_SIZE * 0.03);
    const cornerRadius = activePreset.supportsMultiply && blendWhiteBg ? 12 : 28;
    const shadowAlpha = Math.max(0, Math.min(1, shadowIntensity / 100));

    // Ground contact shadow ellipse underneath product
    if (shadowAlpha > 0.01) {
      ctx.save();
      const groundY = Math.min(CANVAS_SIZE * 0.87, drawY + drawH + 18);
      const groundGrad = ctx.createRadialGradient(
        CANVAS_SIZE / 2,
        groundY,
        drawW * 0.06,
        CANVAS_SIZE / 2,
        groundY,
        drawW * 0.56,
      );
      groundGrad.addColorStop(0, `rgba(18, 14, 10, ${shadowAlpha * 0.5})`);
      groundGrad.addColorStop(0.6, `rgba(18, 14, 10, ${shadowAlpha * 0.2})`);
      groundGrad.addColorStop(1, "rgba(18, 14, 10, 0)");
      ctx.fillStyle = groundGrad;
      ctx.beginPath();
      ctx.ellipse(
        CANVAS_SIZE / 2,
        groundY,
        drawW * 0.56,
        Math.max(18, drawH * 0.065),
        0,
        0,
        Math.PI * 2,
      );
      ctx.fill();
      ctx.restore();
    }

    // Soft floating drop shadow behind the product card
    if (shadowAlpha > 0.01 && !(activePreset.supportsMultiply && blendWhiteBg)) {
      ctx.save();
      ctx.shadowColor = activePreset.isDark
        ? `rgba(0, 0, 0, ${0.3 + shadowAlpha * 0.5})`
        : `rgba(38, 28, 16, ${shadowAlpha * 0.36})`;
      ctx.shadowBlur = 18 + shadowAlpha * 52;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 12 + shadowAlpha * 20;
      drawRoundedRect(ctx, drawX, drawY, drawW, drawH, cornerRadius);
      ctx.fillStyle = activePreset.isDark ? "#1a150e" : "#ffffff";
      ctx.fill();
      ctx.restore();
    }

    // Draw the enhanced product photo
    ctx.save();
    drawRoundedRect(ctx, drawX, drawY, drawW, drawH, cornerRadius);
    ctx.clip();
    if (activePreset.supportsMultiply && blendWhiteBg) {
      ctx.globalCompositeOperation = "multiply";
    }
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(104%)`;
    ctx.drawImage(loadedImage, drawX, drawY, drawW, drawH);
    ctx.restore();

    // Subtle luxury specular rim frame
    if (goldFrame && !(activePreset.supportsMultiply && blendWhiteBg)) {
      ctx.save();
      drawRoundedRect(ctx, drawX, drawY, drawW, drawH, cornerRadius);
      ctx.strokeStyle = activePreset.isDark
        ? "rgba(223, 195, 135, 0.72)"
        : "rgba(198, 161, 91, 0.55)";
      ctx.lineWidth = activePreset.isDark ? 4 : 3;
      ctx.stroke();
      ctx.restore();
    }
  }, [
    preset,
    loadedImage,
    scalePct,
    shadowIntensity,
    brightness,
    contrast,
    blendWhiteBg,
    goldFrame,
    activePreset,
  ]);

  useEffect(() => {
    if (open) renderStudio();
  }, [open, renderStudio]);

  const handleLocalFile = (file: File | undefined) => {
    if (!file) return;
    if (localObjectUrl) URL.revokeObjectURL(localObjectUrl);
    const nextUrl = URL.createObjectURL(file);
    setLocalObjectUrl(nextUrl);
    setLoadError("");
    setCorsBlocked(false);
  };

  const handleReset = () => {
    setBrightness(105);
    setContrast(106);
    setShadowIntensity(55);
    setScalePct(76);
    setBlendWhiteBg(false);
    setGoldFrame(true);
    setAiTip(null);
  };

  const handleAiSuggestPreset = async () => {
    if (!loadedImage || aiSuggesting) return;
    if (!token) {
      toast.error("يرجى تسجيل الدخول إلى لوحة التاجر لاستخدام التحليل الذكي.");
      return;
    }
    setAiSuggesting(true);
    setAiTip(null);
    try {
      const iw = loadedImage.naturalWidth || loadedImage.width || 1;
      const ih = loadedImage.naturalHeight || loadedImage.height || 1;
      const maxDim = 512;
      const ratio = Math.min(1, maxDim / Math.max(iw, ih));
      const tmp = document.createElement("canvas");
      tmp.width = Math.max(1, Math.round(iw * ratio));
      tmp.height = Math.max(1, Math.round(ih * ratio));
      const tCtx = tmp.getContext("2d");
      if (!tCtx) throw new Error("تعذر قراءة الصورة للتحليل");
      tCtx.drawImage(loadedImage, 0, 0, tmp.width, tmp.height);
      const imageDataUrl = tmp.toDataURL("image/jpeg", 0.8);

      const advice = await suggestStudioFn({
        data: {
          token,
          imageDataUrl,
          ...(productName ? { productName } : {}),
        },
      });
      setPreset(advice.preset);
      setBrightness(advice.brightness);
      setContrast(advice.contrast);
      setShadowIntensity(advice.shadowIntensity);
      setGoldFrame(advice.goldFrame);
      setBlendWhiteBg(advice.blendWhiteBg);
      setAiTip(advice.tip);
      toast.success("تم تطبيق أفضل إضاءة وخلفية مقترحة بواسطة Gemini");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "تعذر تحليل إضاءة الصورة حالياً");
    } finally {
      setAiSuggesting(false);
    }
  };

  const handleSave = async () => {
    const canvas = canvasRef.current;
    if (!canvas || !loadedImage) return;
    setSaving(true);
    setLoadError("");
    try {
      const file = await canvasToCompressedFile(canvas, "studio-product", 0.88);
      const label = activePreset.label;
      onSave(file, `استوديو: ${label} • ${formatBytesCompact(file.size)}`);
      onOpenChange(false);
    } catch {
      setLoadError(
        "تعذر تصدير الصورة الحالية. يرجى اختيار الصورة مباشرة من جهازك ثم إعادة المحاولة.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-h-[92dvh] max-w-3xl overflow-y-auto border-gold/45 bg-background p-4 sm:p-6"
      >
        <DialogHeader className="text-right">
          <DialogTitle className="flex items-center gap-2 text-lg font-bold text-ink">
            <Sparkles className="size-5 text-gold" />
            استوديو الخلفيات الذكي لتصوير السلعة
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {productName
              ? `اختر خلفية احترافية لمنتج «${productName}» واضبط الإضاءة والظل لحفظها كصورة رئيسية.`
              : "اختر خلفية احترافية واضبط الإضاءة والظل لحفظها كصورة رئيسية للموديل."}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 grid gap-5 md:grid-cols-[1fr_1.05fr]">
          {/* Preview Canvas */}
          <div className="space-y-3">
            <div className="relative overflow-hidden rounded-2xl border border-gold/40 bg-ink/5 shadow-sm">
              <canvas
                ref={canvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                className="aspect-square w-full object-contain"
              />
              {loadingImage && (
                <div className="absolute inset-0 grid place-items-center bg-background/60 backdrop-blur-xs">
                  <LoaderCircle className="size-7 animate-spin text-gold" />
                </div>
              )}
              {!loadingImage && !loadedImage && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/55 p-4 text-center text-champagne">
                  <p className="max-w-xs text-xs font-medium">
                    {loadError || "اختر صورة من جهازك أو من صور الموديل لتبدأ التحسين"}
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => localFileInputRef.current?.click()}
                    className="rounded-full border border-gold/60 bg-gold text-ink hover:bg-gold/90"
                  >
                    <ImagePlus className="size-4" /> اختيار صورة من الجهاز
                  </Button>
                </div>
              )}
            </div>

            {availableImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {availableImages.map((src, idx) => {
                  const isCurrent = !localObjectUrl && src === selectedSrc;
                  return (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => {
                        if (localObjectUrl) {
                          URL.revokeObjectURL(localObjectUrl);
                          setLocalObjectUrl(null);
                        }
                        setSelectedSrc(src);
                      }}
                      className={cn(
                        "relative size-14 shrink-0 overflow-hidden rounded-lg border-2 transition",
                        isCurrent ? "border-gold ring-2 ring-gold/30" : "border-border opacity-75",
                      )}
                    >
                      <img src={src} alt="" className="size-full object-cover" />
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => localFileInputRef.current?.click()}
                className="rounded-full border-gold/45 text-xs hover:bg-champagne/25"
              >
                <ImagePlus className="size-3.5 text-gold" /> رفع صورة أخرى من الجهاز
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="rounded-full text-xs text-muted-foreground"
              >
                <RotateCcw className="size-3.5" /> إعادة الضبط
              </Button>
              <input
                ref={localFileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(e) => {
                  handleLocalFile(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
          </div>

          {/* Studio Controls */}
          <div className="space-y-4">
            {token && (
              <div className="space-y-2 rounded-2xl border border-gold/45 bg-gradient-to-l from-champagne/25 via-champagne/10 to-card p-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-xs font-extrabold text-ink">
                      <Sparkles className="size-3.5 text-gold" />
                      <span>مخرج تصوير ذكي بـ Gemini</span>
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      يحلل ألوان المنتج ويختار الخلفية والإضاءة الأنسب تلقائياً.
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    disabled={!loadedImage || loadingImage || aiSuggesting}
                    data-testid="studio-ai-suggest-btn"
                    onClick={() => void handleAiSuggestPreset()}
                    className="h-8 shrink-0 gap-1.5 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90 disabled:opacity-50"
                  >
                    {aiSuggesting ? (
                      <LoaderCircle className="size-3.5 animate-spin text-gold" />
                    ) : (
                      <Sparkles className="size-3.5 text-gold" />
                    )}
                    <span>ضبط تلقائي</span>
                  </Button>
                </div>
                {aiTip && (
                  <p
                    data-testid="studio-ai-tip"
                    className="rounded-xl border border-gold/30 bg-background/90 px-2.5 py-1.5 text-[11px] font-medium text-ink"
                  >
                    {aiTip}
                  </p>
                )}
              </div>
            )}

            <div className="space-y-2">
              <p className="text-xs font-bold text-ink">اختر الخلفية الاحترافية</p>
              <div className="grid grid-cols-2 gap-2">
                {STUDIO_PRESETS.map((item) => {
                  const active = item.id === preset;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPreset(item.id)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl border p-2.5 text-right transition",
                        active
                          ? "border-gold bg-ink text-champagne shadow-sm"
                          : "border-border bg-card hover:border-gold/55",
                      )}
                    >
                      <span
                        className="size-9 shrink-0 rounded-lg border border-gold/40 shadow-inner"
                        style={{ background: item.swatch }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[11px] font-bold">{item.label}</span>
                        <span
                          className={cn(
                            "block truncate text-[10px]",
                            active ? "text-champagne/75" : "text-muted-foreground",
                          )}
                        >
                          {item.subtitle}
                        </span>
                      </span>
                      {active && <Check className="size-3.5 shrink-0 text-gold" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-gold/30 bg-card p-3.5">
              <label className="block space-y-1.5">
                <span className="flex items-center justify-between text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Sun className="size-3.5 text-gold" /> الإضاءة
                  </span>
                  <span className="font-bold text-gold tabular-nums">{brightness}%</span>
                </span>
                <input
                  type="range"
                  min={70}
                  max={140}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#c6a15b]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center justify-between text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="size-3.5 text-gold" /> الظل حول المنتج
                  </span>
                  <span className="font-bold text-gold tabular-nums">{shadowIntensity}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={shadowIntensity}
                  onChange={(e) => setShadowIntensity(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#c6a15b]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center justify-between text-xs font-medium">
                  <span>تباين الصورة</span>
                  <span className="font-bold text-gold tabular-nums">{contrast}%</span>
                </span>
                <input
                  type="range"
                  min={85}
                  max={130}
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#c6a15b]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="flex items-center justify-between text-xs font-medium">
                  <span>حجم المنتج داخل الإطار</span>
                  <span className="font-bold text-gold tabular-nums">{scalePct}%</span>
                </span>
                <input
                  type="range"
                  min={55}
                  max={94}
                  value={scalePct}
                  onChange={(e) => setScalePct(Number(e.target.value))}
                  className="h-2 w-full cursor-pointer accent-[#c6a15b]"
                />
              </label>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  aria-pressed={goldFrame}
                  onClick={() => setGoldFrame((prev) => !prev)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[11px] font-semibold transition",
                    goldFrame
                      ? "border-gold bg-champagne/35 text-ink"
                      : "border-border text-muted-foreground",
                  )}
                >
                  إطار ذهبي أنيق
                </button>
                {activePreset.supportsMultiply && (
                  <button
                    type="button"
                    aria-pressed={blendWhiteBg}
                    onClick={() => setBlendWhiteBg((prev) => !prev)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[11px] font-semibold transition",
                      blendWhiteBg
                        ? "border-gold bg-champagne/35 text-ink"
                        : "border-border text-muted-foreground",
                    )}
                  >
                    دمج الخلفية البيضاء تلقائياً
                  </button>
                )}
              </div>
            </div>

            {corsBlocked && (
              <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200">
                الصورة الحالية من رابط خارجي محمي؛ اضغط «رفع صورة أخرى من الجهاز» لحفظ النسخة
                المحسّنة.
              </p>
            )}

            <div className="flex gap-2.5 pt-1">
              <Button
                type="button"
                disabled={saving || !loadedImage || loadingImage}
                onClick={() => void handleSave()}
                className="flex-1 rounded-full border border-gold/60 bg-ink text-xs font-bold text-champagne hover:bg-ink/90"
              >
                {saving ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin text-gold" /> جاري الحفظ...
                  </>
                ) : (
                  <>
                    <Sparkles className="size-4 text-gold" /> حفظ كصورة رئيسية للموديل
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="rounded-full text-xs"
              >
                إلغاء
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
