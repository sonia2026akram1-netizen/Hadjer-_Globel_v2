import QRCode from "qrcode";

export type StudioBackdropId = "studio" | "kids" | "nature" | "luxury" | "marble" | "warm_beige";

export type StudioBackdropMeta = {
  id: StudioBackdropId;
  labelAr: string;
  labelFr: string;
  labelEn: string;
  labelTr: string;
  labelZh: string;
  swatch: string;
  dark: boolean;
};

export const STUDIO_BACKDROPS: StudioBackdropMeta[] = [
  {
    id: "studio",
    labelAr: "ستوديو ناعم",
    labelFr: "Studio doux",
    labelEn: "Soft Studio",
    labelTr: "Yumuşak Stüdyo",
    labelZh: "柔光影棚",
    swatch: "linear-gradient(135deg, #FFFFFF 0%, #EFECE6 100%)",
    dark: false,
  },
  {
    id: "marble",
    labelAr: "رخام عاجي",
    labelFr: "Marbre ivoire",
    labelEn: "Ivory Marble",
    labelTr: "Fildişi Mermer",
    labelZh: "象牙大理石",
    swatch: "linear-gradient(135deg, #FAF8F5 0%, #E7DFCF 55%, #D7CCB5 100%)",
    dark: false,
  },
  {
    id: "warm_beige",
    labelAr: "بيج بوتيك",
    labelFr: "Beige boutique",
    labelEn: "Boutique Beige",
    labelTr: "Butik Bej",
    labelZh: "暖米色精品店",
    swatch: "linear-gradient(135deg, #F6EFE2 0%, #DFCCA9 100%)",
    dark: false,
  },
  {
    id: "kids",
    labelAr: "غرفة أطفال",
    labelFr: "Chambre enfant",
    labelEn: "Kids Room",
    labelTr: "Çocuk Odası",
    labelZh: "温馨儿童房",
    swatch: "linear-gradient(135deg, #FFF7EC 0%, #FCE3D8 50%, #DDEEF7 100%)",
    dark: false,
  },
  {
    id: "nature",
    labelAr: "طبيعة مضيئة",
    labelFr: "Nature claire",
    labelEn: "Sunlit Nature",
    labelTr: "Doğal Işık",
    labelZh: "自然采光",
    swatch: "linear-gradient(135deg, #EEF6EE 0%, #CBE0C4 60%, #9BB892 100%)",
    dark: false,
  },
  {
    id: "luxury",
    labelAr: "إضاءة فاخرة",
    labelFr: "Luxe royal",
    labelEn: "Luxury Gold",
    labelTr: "Lüks Altın",
    labelZh: "黑金奢华",
    swatch: "linear-gradient(135deg, #0B132B 0%, #1C2541 60%, #4A3B1C 100%)",
    dark: true,
  },
];

export function loadImageElement(
  src: string,
  crossOriginAnonymous = false,
): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (crossOriginAnonymous && !src.startsWith("data:") && !src.startsWith("blob:")) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("IMAGE_LOAD_FAILED"));
    img.src = src;
  });
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function drawBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  id: StudioBackdropId,
): void {
  ctx.save();
  if (id === "luxury") {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#0B132B");
    grad.addColorStop(0.55, "#14203E");
    grad.addColorStop(1, "#0B132B");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const glow = ctx.createRadialGradient(w * 0.5, h * 0.38, w * 0.05, w * 0.5, h * 0.38, w * 0.65);
    glow.addColorStop(0, "rgba(212, 175, 55, 0.28)");
    glow.addColorStop(0.5, "rgba(200, 162, 74, 0.08)");
    glow.addColorStop(1, "rgba(11, 19, 43, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Subtle floor shelf
    const shelfY = h * 0.78;
    const shelfGrad = ctx.createLinearGradient(0, shelfY, 0, h);
    shelfGrad.addColorStop(0, "rgba(200, 162, 74, 0.22)");
    shelfGrad.addColorStop(0.18, "rgba(11, 19, 43, 0.85)");
    shelfGrad.addColorStop(1, "#070C1C");
    ctx.fillStyle = shelfGrad;
    ctx.fillRect(0, shelfY, w, h - shelfY);
  } else if (id === "kids") {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#FFF9F2");
    grad.addColorStop(0.68, "#FCECE4");
    grad.addColorStop(0.69, "#F1DFD2");
    grad.addColorStop(1, "#E5CEBE");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Soft pastel shapes
    ctx.fillStyle = "rgba(182, 218, 236, 0.42)";
    ctx.beginPath();
    ctx.arc(w * 0.16, h * 0.18, w * 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(247, 205, 186, 0.45)";
    ctx.beginPath();
    ctx.arc(w * 0.86, h * 0.26, w * 0.19, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255, 240, 190, 0.55)";
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.12, w * 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === "nature") {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#F4F9F2");
    grad.addColorStop(0.55, "#DCEAD6");
    grad.addColorStop(0.75, "#BDD3B5");
    grad.addColorStop(1, "#9BB793");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Sunlight rays
    const sun = ctx.createRadialGradient(w * 0.2, h * 0.1, 10, w * 0.2, h * 0.1, w * 0.8);
    sun.addColorStop(0, "rgba(255, 250, 224, 0.85)");
    sun.addColorStop(1, "rgba(255, 250, 224, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    // Abstract soft leaf silhouettes
    ctx.fillStyle = "rgba(102, 138, 95, 0.16)";
    ctx.beginPath();
    ctx.ellipse(w * 0.08, h * 0.34, w * 0.22, h * 0.08, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(w * 0.92, h * 0.22, w * 0.2, h * 0.07, 0.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === "marble") {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#FFFEFC");
    grad.addColorStop(0.5, "#F5F0E6");
    grad.addColorStop(1, "#E7DEC9");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Delicate gold/stone veins
    ctx.strokeStyle = "rgba(200, 162, 74, 0.18)";
    ctx.lineWidth = Math.max(2, w * 0.004);
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      const startY = h * (0.14 + i * 0.2);
      ctx.moveTo(0, startY);
      ctx.bezierCurveTo(
        w * 0.3,
        startY + h * (i % 2 === 0 ? 0.07 : -0.05),
        w * 0.65,
        startY - h * 0.04,
        w,
        startY + h * 0.08,
      );
      ctx.stroke();
    }

    const baseGrad = ctx.createLinearGradient(0, h * 0.77, 0, h);
    baseGrad.addColorStop(0, "#EFE8D8");
    baseGrad.addColorStop(1, "#DFD3BB");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, h * 0.77, w, h * 0.23);
  } else if (id === "warm_beige") {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#FAF4E9");
    grad.addColorStop(0.7, "#EDE0CA");
    grad.addColorStop(0.71, "#E0CFAF");
    grad.addColorStop(1, "#D2BC95");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const archW = w * 0.68;
    const archH = h * 0.62;
    const archX = (w - archW) / 2;
    const archY = h * 0.14;
    ctx.fillStyle = "rgba(255, 252, 245, 0.55)";
    ctx.beginPath();
    ctx.arc(w / 2, archY + archW / 2, archW / 2, Math.PI, 0, false);
    ctx.lineTo(archX + archW, archY + archH);
    ctx.lineTo(archX, archY + archH);
    ctx.closePath();
    ctx.fill();
  } else {
    // Soft clean studio
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.36, w * 0.08, w * 0.5, h * 0.45, w * 0.85);
    grad.addColorStop(0, "#FFFFFF");
    grad.addColorStop(0.72, "#F6F4EF");
    grad.addColorStop(1, "#E6E1D7");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(11, 19, 43, 0.03)";
    ctx.fillRect(0, h * 0.78, w, h * 0.22);
  }
  ctx.restore();
}

/**
 * Free browser-side edge flood-fill background removal.
 * Works best on solid white, light gray, or uniform studio backgrounds without paid APIs.
 */
export function removeUniformBackground(
  sourceImg: HTMLImageElement,
  tolerance = 36,
): HTMLCanvasElement {
  const maxDim = 960;
  const nw = sourceImg.naturalWidth || sourceImg.width || 1;
  const nh = sourceImg.naturalHeight || sourceImg.height || 1;
  const scale = Math.min(1, maxDim / Math.max(nw, nh));
  const w = Math.max(1, Math.round(nw * scale));
  const h = Math.max(1, Math.round(nh * scale));

  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return off;

  ctx.drawImage(sourceImg, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  // Sample average border background color from 4 corners
  const sampleCoords: ReadonlyArray<readonly [number, number]> = [
    [0, 0],
    [w - 1, 0],
    [0, h - 1],
    [w - 1, h - 1],
    [Math.floor(w / 2), 0],
    [Math.floor(w / 2), h - 1],
  ];
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  for (const [sx, sy] of sampleCoords) {
    const idx = (sy * w + sx) * 4;
    sumR += data[idx] ?? 255;
    sumG += data[idx + 1] ?? 255;
    sumB += data[idx + 2] ?? 255;
  }
  const bgR = sumR / sampleCoords.length;
  const bgG = sumG / sampleCoords.length;
  const bgB = sumB / sampleCoords.length;

  const distSqLimit = tolerance * tolerance * 3;
  const softLimit = (tolerance + 18) * (tolerance + 18) * 3;
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const pushIfBg = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= w || y >= h) return;
    const p = y * w + x;
    if (visited[p]) return;
    const idx = p * 4;
    const dr = (data[idx] ?? 0) - bgR;
    const dg = (data[idx + 1] ?? 0) - bgG;
    const db = (data[idx + 2] ?? 0) - bgB;
    const dSq = dr * dr + dg * dg + db * db;
    if (dSq <= distSqLimit) {
      visited[p] = 1;
      queue[tail++] = p;
    } else if (dSq <= softLimit) {
      // Soft feather alpha on fringe
      const ratio = (dSq - distSqLimit) / Math.max(1, softLimit - distSqLimit);
      data[idx + 3] = Math.round((data[idx + 3] ?? 255) * Math.min(1, ratio));
      visited[p] = 2;
    }
  };

  for (let x = 0; x < w; x += 1) {
    pushIfBg(x, 0);
    pushIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y += 1) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  while (head < tail) {
    const p = queue[head++]!;
    data[p * 4 + 3] = 0;
    const x = p % w;
    const y = (p - x) / w;
    pushIfBg(x + 1, y);
    pushIfBg(x - 1, y);
    pushIfBg(x, y + 1);
    pushIfBg(x, y - 1);
  }

  ctx.putImageData(imageData, 0, 0);
  return off;
}

export function renderStudioComposite(
  canvas: HTMLCanvasElement,
  sourceImg: HTMLImageElement,
  options: {
    backdrop: StudioBackdropId;
    removeBg: boolean;
    tolerance: number;
    scale: number; // 0.6..1.05
    shadowIntensity: number; // 0..100
    goldFrame: boolean;
  },
): { tainted: boolean } {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { tainted: false };

  drawBackdrop(ctx, w, h, options.backdrop);

  let drawable: CanvasImageSource = sourceImg;
  let dw = sourceImg.naturalWidth || sourceImg.width || 1;
  let dh = sourceImg.naturalHeight || sourceImg.height || 1;
  let tainted = false;

  if (options.removeBg) {
    try {
      const cutout = removeUniformBackground(sourceImg, options.tolerance);
      drawable = cutout;
      dw = cutout.width;
      dh = cutout.height;
    } catch {
      tainted = true;
    }
  }

  const maxW = w * 0.78 * options.scale;
  const maxH = h * 0.72 * options.scale;
  const fit = Math.min(maxW / dw, maxH / dh);
  const drawW = dw * fit;
  const drawH = dh * fit;
  const dx = (w - drawW) / 2;
  const dy = (h - drawH) / 2 - h * 0.02;

  // Ground contact shadow
  if (options.shadowIntensity > 0) {
    const alpha = (options.shadowIntensity / 100) * (options.backdrop === "luxury" ? 0.55 : 0.28);
    ctx.save();
    const grad = ctx.createRadialGradient(
      w / 2,
      dy + drawH * 0.96,
      drawW * 0.08,
      w / 2,
      dy + drawH * 0.96,
      drawW * 0.48,
    );
    grad.addColorStop(0, `rgba(11, 19, 43, ${alpha.toFixed(3)})`);
    grad.addColorStop(1, "rgba(11, 19, 43, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(
      w / 2,
      dy + drawH * 0.96,
      drawW * 0.46,
      Math.max(12, drawH * 0.06),
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  if (!options.removeBg) {
    drawRoundedRectPath(ctx, dx, dy, drawW, drawH, Math.min(32, w * 0.032));
    ctx.clip();
  }
  if (options.shadowIntensity > 0 && options.removeBg) {
    ctx.shadowColor = `rgba(11, 19, 43, ${((options.shadowIntensity / 100) * 0.35).toFixed(2)})`;
    ctx.shadowBlur = Math.round(w * 0.045);
    ctx.shadowOffsetY = Math.round(h * 0.014);
  }
  ctx.drawImage(drawable, dx, dy, drawW, drawH);
  ctx.restore();

  if (options.goldFrame) {
    ctx.save();
    ctx.strokeStyle = "#C8A24A";
    ctx.lineWidth = Math.max(4, Math.round(w * 0.008));
    drawRoundedRectPath(ctx, w * 0.04, h * 0.04, w * 0.92, h * 0.92, Math.round(w * 0.03));
    ctx.stroke();
    ctx.restore();
  }

  return { tainted };
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 2,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0]!;
  for (let i = 1; i < words.length; i += 1) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      if (lines.length >= maxLines) break;
      current = words[i]!;
    }
  }
  if (lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

export async function renderPinterestPin(
  canvas: HTMLCanvasElement,
  params: {
    productImg: HTMLImageElement | null;
    productName: string;
    priceLabel: string;
    shopName: string;
    shopLogoDataUrl?: string | null;
    ctaText: string;
    badgeText?: string;
    productUrl: string;
    showQr: boolean;
    dir: "rtl" | "ltr";
  },
): Promise<void> {
  const W = 1000;
  const H = 1500;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Ivory luxury background with subtle navy/gold accents
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#FAF8F5");
  bg.addColorStop(1, "#F1EADF");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Top navy header ribbon
  ctx.fillStyle = "#0B132B";
  ctx.fillRect(0, 0, W, 168);

  // Gold accent line below header
  ctx.fillStyle = "#C8A24A";
  ctx.fillRect(0, 168, W, 6);

  // Shop logo circle in header
  const logoRadius = 46;
  const logoCx = params.dir === "rtl" ? W - 96 : 96;
  const logoCy = 84;
  ctx.save();
  ctx.beginPath();
  ctx.arc(logoCx, logoCy, logoRadius, 0, Math.PI * 2);
  ctx.fillStyle = "#FAF8F5";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#C8A24A";
  ctx.stroke();
  ctx.clip();
  let logoDrawn = false;
  if (params.shopLogoDataUrl) {
    try {
      const logoImg = await loadImageElement(params.shopLogoDataUrl);
      ctx.drawImage(
        logoImg,
        logoCx - logoRadius,
        logoCy - logoRadius,
        logoRadius * 2,
        logoRadius * 2,
      );
      logoDrawn = true;
    } catch {
      logoDrawn = false;
    }
  }
  if (!logoDrawn) {
    ctx.fillStyle = "#0B132B";
    ctx.font = "800 42px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const initial = Array.from(params.shopName.trim())[0] ?? "ه";
    ctx.fillText(initial, logoCx, logoCy + 3);
  }
  ctx.restore();

  // Shop name & mall brand
  ctx.save();
  ctx.direction = params.dir;
  ctx.textAlign = params.dir === "rtl" ? "right" : "left";
  const textX = params.dir === "rtl" ? W - 166 : 166;
  ctx.fillStyle = "#F5D77F";
  ctx.font = "800 38px system-ui, -apple-system, sans-serif";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(params.shopName.trim() || "هاجر مول العالمي", textX, 82, 680);
  ctx.fillStyle = "rgba(250, 248, 245, 0.82)";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.fillText("هاجر مول العالمي • Hadjer Global Mall", textX, 120, 680);
  ctx.restore();

  // Outer gold frame for product showcase
  const frameX = 64;
  const frameY = 214;
  const frameW = W - 128;
  const frameH = 820;
  ctx.save();
  ctx.shadowColor = "rgba(11, 19, 43, 0.14)";
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  drawRoundedRectPath(ctx, frameX, frameY, frameW, frameH, 36);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRectPath(ctx, frameX, frameY, frameW, frameH, 36);
  ctx.clip();
  if (params.productImg) {
    const iw = params.productImg.naturalWidth || params.productImg.width || 1;
    const ih = params.productImg.naturalHeight || params.productImg.height || 1;
    const coverScale = Math.max(frameW / iw, frameH / ih);
    const dw = iw * coverScale;
    const dh = ih * coverScale;
    ctx.drawImage(
      params.productImg,
      frameX + (frameW - dw) / 2,
      frameY + (frameH - dh) / 2,
      dw,
      dh,
    );
  } else {
    drawBackdrop(ctx, frameW, frameH, "marble");
  }
  ctx.restore();

  // Gold hairline frame
  ctx.save();
  drawRoundedRectPath(ctx, frameX, frameY, frameW, frameH, 36);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(200, 162, 74, 0.72)";
  ctx.stroke();
  ctx.restore();

  // Optional promo badge pill at top corner of product photo
  if (params.badgeText?.trim()) {
    ctx.save();
    ctx.font = "800 28px system-ui, -apple-system, sans-serif";
    const badgeW = Math.min(
      380,
      Math.max(180, ctx.measureText(params.badgeText.trim()).width + 64),
    );
    const badgeX = params.dir === "rtl" ? frameX + frameW - badgeW - 28 : frameX + 28;
    const badgeY = frameY + 28;
    drawRoundedRectPath(ctx, badgeX, badgeY, badgeW, 62, 31);
    ctx.fillStyle = "#0B132B";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#C8A24A";
    ctx.stroke();
    ctx.fillStyle = "#F5D77F";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(params.badgeText.trim(), badgeX + badgeW / 2, badgeY + 32, badgeW - 24);
    ctx.restore();
  }

  // Product Title
  ctx.save();
  ctx.direction = params.dir;
  ctx.fillStyle = "#0B132B";
  ctx.font = "800 50px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const lines = wrapCanvasText(ctx, params.productName.trim() || "منتج مميز", W - 140, 2);
  let cursorY = 1072;
  for (const line of lines) {
    ctx.fillText(line, W / 2, cursorY, W - 140);
    cursorY += 62;
  }

  // Price Pill
  if (params.priceLabel.trim()) {
    ctx.font = "800 42px system-ui, -apple-system, sans-serif";
    const pillW = Math.min(
      480,
      Math.max(240, ctx.measureText(params.priceLabel.trim()).width + 78),
    );
    const pillX = (W - pillW) / 2;
    const pillY = Math.max(1152, cursorY + 12);
    drawRoundedRectPath(ctx, pillX, pillY, pillW, 76, 38);
    ctx.fillStyle = "#C8A24A";
    ctx.fill();
    ctx.fillStyle = "#0B132B";
    ctx.textBaseline = "middle";
    ctx.fillText(params.priceLabel.trim(), W / 2, pillY + 39, pillW - 30);
  }
  ctx.restore();

  // Footer Bar with CTA + QR
  const footerY = 1280;
  ctx.fillStyle = "#0B132B";
  ctx.fillRect(0, footerY, W, H - footerY);
  ctx.fillStyle = "#C8A24A";
  ctx.fillRect(0, footerY, W, 5);

  // CTA Button graphic
  const ctaX = params.showQr ? (params.dir === "rtl" ? 260 : 72) : 140;
  const ctaW = params.showQr ? 660 : 720;
  const ctaY = footerY + 54;
  drawRoundedRectPath(ctx, ctaX, ctaY, ctaW, 84, 42);
  ctx.fillStyle = "#C8A24A";
  ctx.fill();

  ctx.save();
  ctx.fillStyle = "#0B132B";
  ctx.font = "800 38px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(params.ctaText.trim() || "تسوّق الآن", ctaX + ctaW / 2, ctaY + 44, ctaW - 40);
  ctx.restore();

  // Compact link text beneath CTA
  const displayLink =
    params.productUrl.replace(/^https?:\/\//i, "").split("?")[0] ?? params.productUrl;
  ctx.save();
  ctx.fillStyle = "rgba(250, 248, 245, 0.78)";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(displayLink.slice(0, 52), ctaX + ctaW / 2, footerY + 174, ctaW);
  ctx.restore();

  // Real scannable QR code
  if (params.showQr && params.productUrl) {
    try {
      const qrDataUrl = await QRCode.toDataURL(params.productUrl, {
        width: 164,
        margin: 1,
        color: { dark: "#0B132B", light: "#FAF8F5" },
      });
      const qrImg = await loadImageElement(qrDataUrl);
      const qrSize = 152;
      const qrX = params.dir === "rtl" ? 68 : W - 68 - qrSize;
      const qrY = footerY + 34;
      ctx.save();
      drawRoundedRectPath(ctx, qrX - 8, qrY - 8, qrSize + 16, qrSize + 16, 18);
      ctx.fillStyle = "#FAF8F5";
      ctx.fill();
      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);
      ctx.restore();
    } catch {
      // Skip QR gracefully if encoding fails
    }
  }
}

export function exportCanvasBlob(
  canvas: HTMLCanvasElement,
  format: "image/png" | "image/jpeg",
  quality = 0.92,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("EXPORT_BLOB_FAILED"));
      },
      format,
      quality,
    );
  });
}

export function isMediaRecorderSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.MediaRecorder !== "undefined" &&
    typeof HTMLCanvasElement !== "undefined" &&
    typeof HTMLCanvasElement.prototype.captureStream === "function"
  );
}

function pickVideoMimeType(): string {
  if (typeof window === "undefined" || typeof window.MediaRecorder === "undefined") return "";
  const candidates = [
    "video/mp4;codecs=avc1",
    "video/mp4",
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm",
  ];
  for (const mime of candidates) {
    try {
      if (window.MediaRecorder.isTypeSupported(mime)) return mime;
    } catch {
      // Continue checking next MIME type
    }
  }
  return "";
}

export async function generatePromoVideo(params: {
  images: HTMLImageElement[];
  title: string;
  priceLabel: string;
  shopName: string;
  shopLogoDataUrl?: string | null;
  ctaText: string;
  durationSec: number; // 6..15
  dir: "rtl" | "ltr";
  onProgress?: (pct: number) => void;
}): Promise<{ blob: Blob; mimeType: string; extension: "mp4" | "webm" }> {
  if (!isMediaRecorderSupported()) {
    throw new Error("MEDIARECORDER_UNSUPPORTED");
  }
  if (params.images.length < 2) {
    throw new Error("NEED_MIN_TWO_IMAGES");
  }

  const W = 720;
  const H = 1280;
  const fps = 24;
  const durationMs = Math.max(6, Math.min(15, params.durationSec)) * 1000;
  const slideMs = durationMs / params.images.length;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("CANVAS_UNAVAILABLE");

  let logoImg: HTMLImageElement | null = null;
  if (params.shopLogoDataUrl) {
    try {
      logoImg = await loadImageElement(params.shopLogoDataUrl);
    } catch {
      logoImg = null;
    }
  }

  const mimeType = pickVideoMimeType();
  const stream = canvas.captureStream(fps);
  const recorder = mimeType
    ? new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 2_200_000 })
    : new MediaRecorder(stream);

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  const stopped = new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => {
      const finalType = mimeType || "video/webm";
      resolve(new Blob(chunks, { type: finalType }));
    };
    recorder.onerror = () => reject(new Error("RECORDER_ERROR"));
  });

  const drawCoverSlide = (img: HTMLImageElement, alpha: number, zoom: number, panX: number) => {
    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const baseScale = Math.max(W / iw, H / ih) * zoom;
    const dw = iw * baseScale;
    const dh = ih * baseScale;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.drawImage(img, (W - dw) / 2 + panX, (H - dh) / 2, dw, dh);
    ctx.restore();
  };

  recorder.start(200);
  const startTime = performance.now();

  await new Promise<void>((resolve) => {
    const step = (now: number) => {
      const elapsed = Math.min(durationMs, now - startTime);
      const slideIndex = Math.min(params.images.length - 1, Math.floor(elapsed / slideMs));
      const slideElapsed = elapsed - slideIndex * slideMs;
      const t = Math.max(0, Math.min(1, slideElapsed / slideMs));

      // Background base
      ctx.fillStyle = "#0B132B";
      ctx.fillRect(0, 0, W, H);

      // Smooth Ken Burns zoom & gentle pan
      const currentImg = params.images[slideIndex]!;
      const zoom = 1.02 + t * 0.09;
      const panX = (slideIndex % 2 === 0 ? 1 : -1) * (t - 0.5) * 26;
      drawCoverSlide(currentImg, 1, zoom, panX);

      // Cross-fade incoming transition
      if (slideIndex > 0 && t < 0.2) {
        const prevImg = params.images[slideIndex - 1]!;
        drawCoverSlide(prevImg, 1 - t / 0.2, 1.08, 0);
      }

      // Elegant top & bottom dark gradient scrims
      const topGrad = ctx.createLinearGradient(0, 0, 0, 260);
      topGrad.addColorStop(0, "rgba(11, 19, 43, 0.85)");
      topGrad.addColorStop(1, "rgba(11, 19, 43, 0)");
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, W, 260);

      const botGrad = ctx.createLinearGradient(0, H - 430, 0, H);
      botGrad.addColorStop(0, "rgba(11, 19, 43, 0)");
      botGrad.addColorStop(0.55, "rgba(11, 19, 43, 0.82)");
      botGrad.addColorStop(1, "rgba(11, 19, 43, 0.96)");
      ctx.fillStyle = botGrad;
      ctx.fillRect(0, H - 430, W, 430);

      // Top shop badge
      ctx.save();
      const logoR = 30;
      const logoCx = params.dir === "rtl" ? W - 64 : 64;
      const logoCy = 78;
      ctx.beginPath();
      ctx.arc(logoCx, logoCy, logoR, 0, Math.PI * 2);
      ctx.fillStyle = "#FAF8F5";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#C8A24A";
      ctx.stroke();
      ctx.clip();
      if (logoImg) {
        ctx.drawImage(logoImg, logoCx - logoR, logoCy - logoR, logoR * 2, logoR * 2);
      } else {
        ctx.fillStyle = "#0B132B";
        ctx.font = "800 28px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(Array.from(params.shopName.trim())[0] ?? "ه", logoCx, logoCy + 2);
      }
      ctx.restore();

      ctx.save();
      ctx.direction = params.dir;
      ctx.fillStyle = "#F5D77F";
      ctx.font = "800 28px system-ui, sans-serif";
      ctx.textAlign = params.dir === "rtl" ? "right" : "left";
      ctx.textBaseline = "middle";
      ctx.fillText(
        params.shopName.trim() || "هاجر مول العالمي",
        params.dir === "rtl" ? W - 110 : 110,
        78,
        520,
      );
      ctx.restore();

      // Slide-up Title, Price & CTA
      const textReveal = Math.min(1, elapsed / 700);
      ctx.save();
      ctx.globalAlpha = textReveal;
      ctx.direction = params.dir;
      ctx.textAlign = "center";
      ctx.fillStyle = "#FAF8F5";
      ctx.font = "800 42px system-ui, sans-serif";
      const lines = wrapCanvasText(ctx, params.title.trim() || "تشكيلة مميزة", W - 96, 2);
      let y = H - 295;
      for (const line of lines) {
        ctx.fillText(line, W / 2, y, W - 96);
        y += 52;
      }
      if (params.priceLabel.trim()) {
        ctx.fillStyle = "#F5D77F";
        ctx.font = "800 40px system-ui, sans-serif";
        ctx.fillText(params.priceLabel.trim(), W / 2, y + 18, W - 96);
      }
      // CTA Pill
      const ctaY = H - 130;
      drawRoundedRectPath(ctx, W / 2 - 190, ctaY, 380, 68, 34);
      ctx.fillStyle = "#C8A24A";
      ctx.fill();
      ctx.fillStyle = "#0B132B";
      ctx.font = "800 30px system-ui, sans-serif";
      ctx.textBaseline = "middle";
      ctx.fillText(params.ctaText.trim() || "تسوّق الآن", W / 2, ctaY + 35, 340);
      ctx.restore();

      // Subtle gold progress bar
      const pct = elapsed / durationMs;
      ctx.fillStyle = "rgba(250, 248, 245, 0.2)";
      ctx.fillRect(48, H - 34, W - 96, 6);
      ctx.fillStyle = "#C8A24A";
      ctx.fillRect(48, H - 34, (W - 96) * pct, 6);

      params.onProgress?.(Math.round(pct * 100));

      if (elapsed < durationMs) {
        window.requestAnimationFrame(step);
      } else {
        resolve();
      }
    };
    window.requestAnimationFrame(step);
  });

  recorder.stop();
  stream.getTracks().forEach((track) => track.stop());
  const blob = await stopped;
  const finalMime = mimeType || "video/webm";
  const extension = finalMime.includes("mp4") ? "mp4" : "webm";
  return { blob, mimeType: finalMime, extension };
}
