// Client-side image compression utility using HTML Canvas (WebP preferred with JPEG fallback).

export type CompressionResult = {
  file: File;
  originalBytes: number;
  compressedBytes: number;
  wasCompressed: boolean;
};

export function formatBytesCompact(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export async function compressImageFile(
  file: File,
  options?: { maxDimension?: number; quality?: number },
): Promise<CompressionResult> {
  const originalBytes = file.size;
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { file, originalBytes, compressedBytes: originalBytes, wasCompressed: false };
  }

  const maxDimension = options?.maxDimension ?? 1280;
  const quality = options?.quality ?? 0.82;

  try {
    const objectUrl = URL.createObjectURL(file);
    let img: HTMLImageElement;
    try {
      img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("تعذر قراءة الصورة"));
        el.src = objectUrl;
      });
    } finally {
      URL.revokeObjectURL(objectUrl);
    }

    const largest = Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height);
    const scale = largest > maxDimension ? maxDimension / largest : 1;
    const targetWidth = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
    const targetHeight = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return { file, originalBytes, compressedBytes: originalBytes, wasCompressed: false };
    }
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const exportBlob = (mimeType: string) =>
      new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mimeType, quality));

    let blob = await exportBlob("image/webp");
    let extension = "webp";
    let outputType = "image/webp";
    if (!blob || blob.type !== "image/webp") {
      blob = await exportBlob("image/jpeg");
      extension = "jpg";
      outputType = "image/jpeg";
    }

    if (!blob || (blob.size >= originalBytes && scale === 1)) {
      return { file, originalBytes, compressedBytes: originalBytes, wasCompressed: false };
    }

    const safeBaseName = file.name.replace(/\.[^.]+$/, "") || "product-photo";
    const compressedFile = new File([blob], `${safeBaseName}.${extension}`, {
      type: outputType,
      lastModified: Date.now(),
    });

    return {
      file: compressedFile,
      originalBytes,
      compressedBytes: compressedFile.size,
      wasCompressed: true,
    };
  } catch {
    return { file, originalBytes, compressedBytes: originalBytes, wasCompressed: false };
  }
}

export async function canvasToCompressedFile(
  canvas: HTMLCanvasElement,
  baseName = "camera-product",
  quality = 0.82,
): Promise<File> {
  const exportBlob = (mimeType: string) =>
    new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mimeType, quality));

  let blob = await exportBlob("image/webp");
  let extension = "webp";
  let outputType = "image/webp";
  if (!blob || blob.type !== "image/webp") {
    blob = await exportBlob("image/jpeg");
    extension = "jpg";
    outputType = "image/jpeg";
  }
  if (!blob) {
    throw new Error("تعذر حفظ الصورة الملتقطة");
  }
  return new File([blob], `${baseName}-${Date.now()}.${extension}`, {
    type: outputType,
    lastModified: Date.now(),
  });
}
