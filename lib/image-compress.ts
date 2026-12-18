// lib/image-compress.ts
// Client-side image auto-compression utility (WebP with JPEG fallback & adaptive target size)

export interface CompressedImageResult {
  dataUrl: string;
  originalSizeKB: number;
  compressedSizeKB: number;
  reductionPercent: number;
  width: number;
  height: number;
  format: string;
  fileName: string;
}

export interface CompressOptions {
  maxWidth?: number;
  maxHeight?: number;
  initialQuality?: number;
  minQuality?: number;
  maxSizeKB?: number;
}

function estimateDataUrlBytes(dataUrl: string): number {
  const base64Part = dataUrl.split(",")[1] || "";
  return Math.round((base64Part.length * 3) / 4);
}

function supportsWebP(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    return canvas.toDataURL("image/webp").startsWith("data:image/webp");
  } catch {
    return false;
  }
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Invalid or corrupted image file."));
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

export async function compressImageFile(
  file: File,
  options: CompressOptions = {}
): Promise<CompressedImageResult> {
  const {
    maxWidth = 1440,
    maxHeight = 1440,
    initialQuality = 0.82,
    minQuality = 0.48,
    maxSizeKB = 220,
  } = options;

  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files (JPG, PNG, WebP, AVIF) are supported.");
  }

  const originalSizeKB = Math.max(1, Math.round(file.size / 1024));
  const img = await loadImageFromFile(file);

  let targetW = img.naturalWidth || img.width;
  let targetH = img.naturalHeight || img.height;

  // Scale down proportionally if exceeding bounds
  if (targetW > maxWidth || targetH > maxHeight) {
    const ratio = Math.min(maxWidth / targetW, maxHeight / targetH);
    targetW = Math.max(1, Math.round(targetW * ratio));
    targetH = Math.max(1, Math.round(targetH * ratio));
  }

  const mimeType = supportsWebP() ? "image/webp" : "image/jpeg";
  const formatLabel = mimeType === "image/webp" ? "WebP" : "JPEG";

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Browser canvas context is unavailable.");
  }

  const renderAt = (w: number, h: number, quality: number): string => {
    canvas.width = w;
    canvas.height = h;
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL(mimeType, quality);
  };

  let quality = initialQuality;
  let dataUrl = renderAt(targetW, targetH, quality);
  let bytes = estimateDataUrlBytes(dataUrl);

  // Adaptive compression loop so stored images stay lightweight
  while (bytes / 1024 > maxSizeKB && quality > minQuality) {
    quality = Math.max(minQuality, Number((quality - 0.1).toFixed(2)));
    dataUrl = renderAt(targetW, targetH, quality);
    bytes = estimateDataUrlBytes(dataUrl);
  }

  // Secondary dimension step-down if image is still above target size
  if (bytes / 1024 > maxSizeKB && targetW > 960) {
    const scale = 960 / targetW;
    targetW = 960;
    targetH = Math.max(1, Math.round(targetH * scale));
    dataUrl = renderAt(targetW, targetH, Math.max(minQuality, 0.65));
    bytes = estimateDataUrlBytes(dataUrl);
  }

  const compressedSizeKB = Math.max(1, Math.round(bytes / 1024));
  const reductionPercent =
    originalSizeKB > compressedSizeKB
      ? Math.round(((originalSizeKB - compressedSizeKB) / originalSizeKB) * 100)
      : 0;

  return {
    dataUrl,
    originalSizeKB,
    compressedSizeKB,
    reductionPercent,
    width: targetW,
    height: targetH,
    format: formatLabel,
    fileName: file.name,
  };
}
