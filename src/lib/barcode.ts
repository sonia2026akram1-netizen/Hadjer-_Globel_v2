import QRCode from "qrcode";

const CODE_SAFE_REGEX = /^[A-Z0-9][A-Z0-9\-_]{1,19}$/;

/**
 * Generates a unique numeric model code with prefix `HM-` (e.g. `HM-1042`).
 * Starts at HM-1042 when no HM-#### codes exist yet, otherwise increments past the highest existing HM number.
 */
export function generateAutoModelCode(existingCodes: readonly string[]): string {
  const taken = new Set(existingCodes.map((c) => c.trim().toUpperCase()));
  let maxNumber = 1041;
  for (const raw of taken) {
    const match = raw.match(/^HM-(\d{4,6})$/);
    if (match?.[1]) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isFinite(parsed) && parsed > maxNumber) {
        maxNumber = parsed;
      }
    }
  }
  let candidateNum = maxNumber + 1;
  while (taken.has(`HM-${candidateNum}`)) {
    candidateNum += 1;
  }
  return `HM-${candidateNum}`;
}

/**
 * Generates a random unused HM-#### code for the "regenerate" button inside the product form.
 */
export function generateRandomModelCode(existingCodes: readonly string[]): string {
  const taken = new Set(existingCodes.map((c) => c.trim().toUpperCase()));
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const num = 1000 + Math.floor(Math.random() * 9000);
    const code = `HM-${num}`;
    if (!taken.has(code)) return code;
  }
  return generateAutoModelCode(existingCodes);
}

/**
 * Extracts a clean uppercase product code from a raw QR / barcode payload or product URL.
 */
export function extractScannedProductCode(rawValue: string): string {
  const cleaned = rawValue.trim();
  if (!cleaned) return "";
  const urlMatch = cleaned.match(/\/p\/([^/?#]+)/i);
  if (urlMatch?.[1]) {
    try {
      return decodeURIComponent(urlMatch[1]).trim().toUpperCase();
    } catch {
      return urlMatch[1].trim().toUpperCase();
    }
  }
  const prefixed = cleaned.match(/^HMALL:([^|\s]+)/i);
  if (prefixed?.[1]) {
    return prefixed[1].trim().toUpperCase();
  }
  return cleaned.toUpperCase();
}

export function isValidProductBarcode(code: string): boolean {
  return CODE_SAFE_REGEX.test(code.trim().toUpperCase());
}

/**
 * ISO/IEC 15417 Code 128B module patterns (11 modules each, except Stop code 106 with 13 modules).
 * Each digit is the width of alternating bar/space starting with a bar.
 */
const CODE128_PATTERNS: readonly string[] = [
  "212222",
  "222122",
  "222221",
  "121223",
  "121322",
  "131222",
  "122213",
  "122312",
  "132212",
  "221213",
  "221312",
  "231212",
  "112232",
  "122132",
  "122231",
  "113222",
  "123122",
  "123221",
  "223211",
  "221132",
  "221231",
  "213212",
  "223112",
  "312131",
  "311222",
  "321122",
  "321221",
  "312212",
  "322112",
  "322211",
  "212123",
  "212321",
  "232121",
  "111323",
  "131123",
  "131321",
  "112313",
  "132113",
  "132311",
  "211313",
  "231113",
  "231311",
  "112133",
  "112331",
  "132131",
  "113123",
  "113321",
  "133121",
  "313121",
  "211331",
  "231131",
  "213113",
  "213311",
  "213131",
  "311123",
  "311321",
  "331121",
  "312113",
  "312311",
  "332111",
  "314111",
  "221411",
  "431111",
  "111224",
  "111422",
  "121124",
  "121421",
  "141122",
  "141221",
  "112214",
  "112412",
  "122114",
  "122411",
  "142112",
  "142211",
  "241211",
  "221114",
  "413111",
  "241112",
  "134111",
  "111242",
  "121142",
  "121241",
  "114212",
  "124112",
  "124211",
  "411212",
  "421112",
  "421211",
  "212141",
  "214121",
  "412121",
  "111143",
  "111341",
  "131141",
  "114113",
  "114311",
  "411113",
  "411311",
  "113141",
  "114131",
  "311141",
  "411131",
  "211412",
  "211214", // 104: Start B
  "211232", // 105: Start C
  "2331112", // 106: Stop
];

/**
 * Encodes an ASCII string (codes 32..126) into a Code 128B bitstring ("1" = black bar, "0" = white space).
 */
export function encodeCode128B(input: string): string {
  const sanitized = input.replace(/[^\x20-\x7E]/g, "").trim() || "HM-1042";
  const values: number[] = [104]; // Start Code B
  let checksum = 104;
  for (let i = 0; i < sanitized.length; i += 1) {
    const val = sanitized.charCodeAt(i) - 32;
    values.push(val);
    checksum += val * (i + 1);
  }
  values.push(checksum % 103);
  values.push(106); // Stop

  let bits = "";
  for (const val of values) {
    const pattern = CODE128_PATTERNS[val];
    if (!pattern) continue;
    for (let j = 0; j < pattern.length; j += 1) {
      const width = Number.parseInt(pattern[j] ?? "1", 10);
      const isBar = j % 2 === 0;
      bits += (isBar ? "1" : "0").repeat(width);
    }
  }
  return bits;
}

/**
 * Converts a Code 128B bitstring into merged bar rectangles `{ x, w }` for crisp SVG/Canvas drawing.
 */
export function getCode128Bars(input: string): {
  bars: Array<{ x: number; w: number }>;
  totalWidth: number;
} {
  const bits = encodeCode128B(input);
  const bars: Array<{ x: number; w: number }> = [];
  let start = -1;
  for (let i = 0; i <= bits.length; i += 1) {
    const on = bits[i] === "1";
    if (on && start === -1) {
      start = i;
    } else if (!on && start !== -1) {
      bars.push({ x: start, w: i - start });
      start = -1;
    }
  }
  return { bars, totalWidth: bits.length };
}

/**
 * Generates a high-contrast QR code data URL encoding the product code.
 */
export async function buildQrDataUrl(
  value: string,
  options?: { width?: number; margin?: number },
): Promise<string> {
  const normalized = value.trim().toUpperCase() || "HM-1042";
  return QRCode.toDataURL(normalized, {
    width: options?.width ?? 280,
    margin: options?.margin ?? 1,
    errorCorrectionLevel: "M",
    color: {
      dark: "#14110e",
      light: "#ffffff",
    },
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to render QR image"));
    img.src = src;
  });
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const LABEL_FOOTER_BY_LOCALE: Record<string, string> = {
  ar: "هاجر مول العالمي · امسح بالكاسة السريعة POS",
  fr: "Hadjer Global Mall · Scanner avec caisse POS",
  en: "Hadjer Global Mall · Scan with Quick POS",
  tr: "Hadjer Global Mall · Hızlı POS ile tara",
  zh: "Hadjer Global Mall · 使用快捷 POS 扫码",
};

/**
 * Draws a crisp, high-resolution printable barcode/QR label card as PNG data URL.
 */
export async function renderBarcodeLabelPng(params: {
  shopName: string;
  productName: string;
  priceText: string;
  code: string;
  qrDataUrl?: string;
  locale?: "ar" | "fr" | "en" | "tr" | "zh";
}): Promise<string> {
  const locale = params.locale ?? "ar";
  const dir = locale === "ar" ? "rtl" : "ltr";
  const fontStack =
    '"Noto Sans", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif';
  const width = 640;
  const height = 520;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx)
    throw new Error(locale === "ar" ? "تعذر إنشاء صورة الملصق" : "Could not generate label image");

  // White background for clean thermal/sticker printing
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  // Outer luxury border
  roundRectPath(ctx, 14, 14, width - 28, height - 28, 28);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#c6a15b";
  ctx.stroke();

  // Top obsidian band
  roundRectPath(ctx, 26, 26, width - 52, 64, 18);
  ctx.fillStyle = "#18140f";
  ctx.fill();

  ctx.direction = dir;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f2dfb8";
  ctx.font = `bold 26px ${fontStack}`;
  ctx.fillText(params.shopName.slice(0, 32), width / 2, 58);

  // Product name
  ctx.fillStyle = "#18140f";
  ctx.font = `bold 30px ${fontStack}`;
  ctx.fillText(params.productName.slice(0, 30), width / 2, 132);

  // Price pill
  roundRectPath(ctx, width / 2 - 150, 162, 300, 56, 28);
  ctx.fillStyle = "#f7f1e3";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#c6a15b";
  ctx.stroke();
  ctx.fillStyle = "#18140f";
  ctx.font = `900 30px ${fontStack}`;
  ctx.fillText(params.priceText, width / 2, 191);

  // Scannable QR code on the right side
  const qrSrc = params.qrDataUrl || (await buildQrDataUrl(params.code, { width: 220, margin: 1 }));
  const qrImg = await loadImage(qrSrc);
  const qrSize = 188;
  const qrX = width - 58 - qrSize;
  const qrY = 248;
  ctx.fillStyle = "#ffffff";
  roundRectPath(ctx, qrX - 8, qrY - 8, qrSize + 16, qrSize + 16, 14);
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#e6dcc8";
  ctx.stroke();
  ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

  // Scannable Code 128B linear barcode on the left side
  const { bars, totalWidth } = getCode128Bars(params.code);
  const areaX = 52;
  const areaW = width - 58 - qrSize - 32 - areaX;
  const barcodeTop = 270;
  const barcodeHeight = 112;
  const moduleW = areaW / Math.max(totalWidth, 1);

  ctx.fillStyle = "#14110e";
  for (const bar of bars) {
    ctx.fillRect(
      areaX + bar.x * moduleW,
      barcodeTop,
      Math.max(bar.w * moduleW, 0.8),
      barcodeHeight,
    );
  }

  // Human-readable code text below linear barcode
  ctx.direction = "ltr";
  ctx.textAlign = "center";
  ctx.fillStyle = "#18140f";
  ctx.font = "bold 28px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(params.code.toUpperCase(), areaX + areaW / 2, barcodeTop + barcodeHeight + 34);

  // Footer caption
  ctx.direction = dir;
  ctx.fillStyle = "#8a7a60";
  ctx.font = `bold 16px ${fontStack}`;
  ctx.fillText(
    LABEL_FOOTER_BY_LOCALE[locale] ?? LABEL_FOOTER_BY_LOCALE.ar!,
    width / 2,
    height - 38,
  );

  return canvas.toDataURL("image/png");
}
