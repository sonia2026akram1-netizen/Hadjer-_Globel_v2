import { jsPDF } from "jspdf";
import {
  ADMIN_WHATSAPP_DISPLAY,
  ADMIN_WHATSAPP_NUMBER,
  type InvoiceRecord,
} from "./commerce-shared";

export type BonStoreMeta = {
  name: string;
  wilaya: string;
  phone: string;
};

export const DEFAULT_BON_STORE_META: BonStoreMeta = {
  name: "Hadjer Global Mall",
  wilaya: "Alger - 69 Wilayas",
  phone: ADMIN_WHATSAPP_DISPLAY,
};

const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;

function hasArabic(value: string): boolean {
  return ARABIC_RE.test(value);
}

function sanitizePdfText(value: string): string {
  // Fallback for non-DOM environments (Node/SSR) using standard PDF Helvetica font.
  return (
    value
      .replace(/[^\x20-\x7E\u00C0-\u024F]/g, " ")
      .replace(/\s+/g, " ")
      .trim() || "-"
  );
}

function formatMoney(amount: number, currency: string): string {
  const formatted = new Intl.NumberFormat("fr-DZ", {
    minimumFractionDigits: currency === "DZD" ? 0 : 2,
    maximumFractionDigits: 2,
  })
    .format(amount)
    .replace(/[\u00A0\u202F]/g, " ");
  return `${formatted} ${currency}`;
}

async function waitForFontsReady(): Promise<void> {
  if (typeof document === "undefined" || !("fonts" in document)) return;
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, 1200);
      }),
    ]);
  } catch {
    // Proceed with available system Arabic fonts.
  }
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3,
): string[] {
  const clean = text.replace(/\s+/g, " ").trim() || "-";
  if (ctx.measureText(clean).width <= maxWidth) return [clean];

  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else if (current) {
      lines.push(current);
      if (lines.length >= maxLines - 1) {
        current = word;
        break;
      }
      current = word;
    } else {
      lines.push(word);
      current = "";
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

/**
 * Renders the 80mm Bon de Vente onto a high-DPI HTML5 Canvas so the browser's
 * native text shaper (HarfBuzz/CoreText/DirectWrite) renders Arabic letters
 * properly connected, shaped, and ordered right-to-left alongside French labels.
 */
async function renderBonCanvasToPdf(
  invoice: InvoiceRecord,
  storeMeta: BonStoreMeta,
): Promise<jsPDF | null> {
  if (typeof document === "undefined") return null;
  await waitForFontsReady();

  const widthPx = 302; // 80mm at 96dpi
  const scale = 3; // Crisp 288dpi thermal PDF output
  const padX = 14;
  const contentW = widthPx - padX * 2;
  const centerX = widthPx / 2;
  const rightX = widthPx - padX;
  const fontFamily = '"Tajawal", "Noto Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif';
  const monoFamily = '"Tajawal", "Noto Sans Arabic", ui-monospace, "Courier New", monospace';

  const measureCanvas = document.createElement("canvas");
  const mctx = measureCanvas.getContext("2d");
  if (!mctx) return null;

  const setFont = (
    ctx: CanvasRenderingContext2D,
    weight: "400" | "600" | "700" | "800",
    size: number,
    family = fontFamily,
  ) => {
    ctx.font = `${weight} ${size}px ${family}`;
  };

  setFont(mctx, "800", 16);
  const storeNameLines = wrapTextLines(mctx, storeMeta.name, contentW, 2);
  setFont(mctx, "400", 11);
  const storeWilayaLines = wrapTextLines(mctx, storeMeta.wilaya, contentW, 2);
  setFont(mctx, "600", 11);
  const clientLines = wrapTextLines(mctx, invoice.customerName, contentW - 58, 2);

  setFont(mctx, "400", 10.5);
  const prodColW = 128;
  const itemRowData = invoice.items.map((item) => {
    const label = item.name === "Livraison" ? "Livraison" : item.name;
    const lines = wrapTextLines(mctx, label, prodColW, 3);
    const height = Math.max(20, lines.length * 14 + 8);
    return { item, lines, height };
  });

  const itemsTotalHeight = itemRowData.reduce((sum, r) => sum + r.height, 0);
  const totalHeightPx =
    18 + // top pad
    storeNameLines.length * 20 +
    storeWilayaLines.length * 15 +
    18 + // phone
    16 + // dashed line
    22 + // BON DE VENTE
    16 * 3 + // facture, cmd, date
    clientLines.length * 16 +
    16 + // customer phone
    16 + // dashed line
    22 + // table header
    itemsTotalHeight +
    16 + // dashed line
    19 * 3 + // ancien, total, versement
    8 + // solid line
    24 + // nouveau solde
    16 + // dashed line
    36 + // footer
    18; // bottom pad

  const canvas = document.createElement("canvas");
  canvas.width = widthPx * scale;
  canvas.height = Math.ceil(totalHeightPx) * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.scale(scale, scale);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, widthPx, Math.ceil(totalHeightPx));
  ctx.fillStyle = "#000000";
  ctx.textBaseline = "top";

  const drawDashedLine = (yPos: number) => {
    ctx.save();
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(padX, yPos);
    ctx.lineTo(rightX, yPos);
    ctx.stroke();
    ctx.restore();
  };

  const drawSolidLine = (yPos: number, width = 1) => {
    ctx.save();
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = width;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(padX, yPos);
    ctx.lineTo(rightX, yPos);
    ctx.stroke();
    ctx.restore();
  };

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    align: CanvasTextAlign,
    direction?: CanvasDirection,
  ) => {
    ctx.save();
    ctx.textAlign = align;
    ctx.direction = direction ?? (hasArabic(text) ? "rtl" : "ltr");
    ctx.fillText(text, x, yPos);
    ctx.restore();
  };

  let y = 16;

  // Header: dynamic shop name, wilaya, phone
  setFont(ctx, "800", 16);
  for (const line of storeNameLines) {
    drawText(line, centerX, y, "center");
    y += 20;
  }
  setFont(ctx, "400", 11);
  for (const line of storeWilayaLines) {
    drawText(line, centerX, y, "center");
    y += 15;
  }
  setFont(ctx, "600", 10.5, monoFamily);
  drawText(`Tél: ${storeMeta.phone}`, centerX, y, "center", "ltr");
  y += 18;

  drawDashedLine(y + 4);
  y += 14;

  // Title
  setFont(ctx, "800", 13);
  drawText("BON DE VENTE", centerX, y, "center", "ltr");
  y += 22;

  // Invoice metadata
  setFont(ctx, "400", 10.5, monoFamily);
  drawText("Facture N°:", padX, y, "left", "ltr");
  setFont(ctx, "700", 10.5, monoFamily);
  drawText(invoice.factureNumber, rightX, y, "right", "ltr");
  y += 16;

  setFont(ctx, "400", 10.5, monoFamily);
  drawText("Cmd:", padX, y, "left", "ltr");
  drawText(invoice.orderNumber, rightX, y, "right", "ltr");
  y += 16;

  const createdLabel = new Date(invoice.createdAt).toLocaleString("fr-FR");
  drawText("Date:", padX, y, "left", "ltr");
  drawText(createdLabel, rightX, y, "right", "ltr");
  y += 16;

  drawText("Client:", padX, y, "left", "ltr");
  setFont(ctx, "600", 11);
  for (const line of clientLines) {
    drawText(line, rightX, y, "right", hasArabic(line) ? "rtl" : "ltr");
    y += 16;
  }

  setFont(ctx, "400", 10.5, monoFamily);
  drawText("Tél:", padX, y, "left", "ltr");
  drawText(invoice.customerPhone, rightX, y, "right", "ltr");
  y += 16;

  drawDashedLine(y + 4);
  y += 14;

  // Table Header: Produit | Qté | PrixU | Total
  const qtyX = padX + 162;
  const priceX = padX + 218;

  setFont(ctx, "700", 10.5);
  drawText("Produit", padX, y, "left", "ltr");
  drawText("Qté", qtyX, y, "right", "ltr");
  drawText("PrixU", priceX, y, "right", "ltr");
  drawText("Total", rightX, y, "right", "ltr");
  y += 17;
  drawSolidLine(y, 1);
  y += 6;

  // Table Rows
  for (const row of itemRowData) {
    setFont(ctx, "400", 10.5);
    let lineY = y;
    for (const line of row.lines) {
      if (hasArabic(line)) {
        drawText(line, padX + prodColW, lineY, "right", "rtl");
      } else {
        drawText(line, padX, lineY, "left", "ltr");
      }
      lineY += 14;
    }

    setFont(ctx, "400", 10.5, monoFamily);
    drawText(String(row.item.qty), qtyX, y, "right", "ltr");
    drawText(String(row.item.priceU), priceX, y, "right", "ltr");
    setFont(ctx, "700", 10.5, monoFamily);
    drawText(String(row.item.total), rightX, y, "right", "ltr");

    y += row.height;
    ctx.save();
    ctx.strokeStyle = "#d4d4d4";
    ctx.lineWidth = 0.7;
    ctx.setLineDash([1.5, 2]);
    ctx.beginPath();
    ctx.moveTo(padX, y - 4);
    ctx.lineTo(rightX, y - 4);
    ctx.stroke();
    ctx.restore();
  }

  y += 4;
  drawDashedLine(y + 2);
  y += 12;

  const drawTotalRow = (label: string, val: string, bold = false, size = 11) => {
    setFont(ctx, bold ? "800" : "400", size, monoFamily);
    drawText(label, padX, y, "left", "ltr");
    drawText(val, rightX, y, "right", "ltr");
    y += bold ? 21 : 18;
  };

  drawTotalRow("Ancien Solde:", formatMoney(invoice.ancienSolde, invoice.currency));
  drawTotalRow("Total:", formatMoney(invoice.totalAmount, invoice.currency), true, 12);
  drawTotalRow("Versement:", formatMoney(invoice.versement, invoice.currency));
  drawSolidLine(y + 1, 1.2);
  y += 8;
  drawTotalRow("Nouveau Solde:", formatMoney(invoice.nouveauSolde, invoice.currency), true, 12.5);

  y += 2;
  drawDashedLine(y + 2);
  y += 12;

  setFont(ctx, "600", 11);
  drawText("Merci pour votre confiance !", centerX, y, "center", "ltr");
  y += 17;
  setFont(ctx, "400", 9.5, monoFamily);
  ctx.fillStyle = "#525252";
  drawText(`Imprimé le: ${new Date().toLocaleString("fr-FR")}`, centerX, y, "center", "ltr");

  const heightMm = Math.max(95, Number(((totalHeightPx / widthPx) * 80).toFixed(2)));
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: [80, heightMm],
  });
  const dataUrl = canvas.toDataURL("image/png");
  doc.addImage(dataUrl, "PNG", 0, 0, 80, heightMm, undefined, "FAST");
  return doc;
}

export function buildBonDeVentePdf(
  invoice: InvoiceRecord,
  storeMeta: BonStoreMeta = DEFAULT_BON_STORE_META,
): jsPDF {
  const baseHeight = 132 + invoice.items.length * 11;
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: [80, Math.max(145, baseHeight)],
  });

  const left = 4;
  const right = 76;
  const center = 40;
  let y = 7;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(sanitizePdfText(storeMeta.name), center, y, { align: "center" });
  y += 4.5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(sanitizePdfText(storeMeta.wilaya), center, y, { align: "center" });
  y += 3.8;
  doc.text(`Tel: ${sanitizePdfText(storeMeta.phone)}`, center, y, { align: "center" });
  y += 4;

  doc.setLineDashPattern([1, 1], 0);
  doc.line(left, y, right, y);
  y += 4.8;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("BON DE VENTE", center, y, { align: "center" });
  y += 4.5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.text(`Facture N°: ${invoice.factureNumber}`, left, y);
  doc.text(`Cmd: ${invoice.orderNumber}`, right, y, { align: "right" });
  y += 3.8;

  const createdLabel = new Date(invoice.createdAt).toLocaleString("fr-FR");
  doc.text(`Date: ${createdLabel}`, left, y);
  y += 3.8;
  doc.text(`Client: ${sanitizePdfText(invoice.customerName)}`, left, y);
  y += 3.8;
  doc.text(`Tel: ${sanitizePdfText(invoice.customerPhone)}`, left, y);
  y += 4;

  doc.line(left, y, right, y);
  y += 4.2;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.text("Produit", left, y);
  doc.text("Qté", 41, y, { align: "right" });
  doc.text("PrixU", 57, y, { align: "right" });
  doc.text("Total", right, y, { align: "right" });
  y += 2;
  doc.setLineDashPattern([], 0);
  doc.line(left, y, right, y);
  y += 4;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.2);
  for (const item of invoice.items) {
    const label = sanitizePdfText(
      item.name === "Livraison" ? "Livraison" : `${item.code} ${item.name}`,
    ).slice(0, 20);
    doc.text(label, left, y);
    doc.text(String(item.qty), 41, y, { align: "right" });
    doc.text(String(item.priceU), 57, y, { align: "right" });
    doc.text(String(item.total), right, y, { align: "right" });
    y += 5;
  }

  y += 1;
  doc.setLineDashPattern([1, 1], 0);
  doc.line(left, y, right, y);
  y += 4.8;

  const drawTotalRow = (label: string, val: string, bold = false) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(bold ? 9 : 8);
    doc.text(label, left, y);
    doc.text(val, right, y, { align: "right" });
    y += bold ? 5.5 : 4.5;
  };

  drawTotalRow("Ancien Solde:", formatMoney(invoice.ancienSolde, invoice.currency));
  drawTotalRow("Total:", formatMoney(invoice.totalAmount, invoice.currency), true);
  drawTotalRow("Versement:", formatMoney(invoice.versement, invoice.currency));
  doc.setLineDashPattern([], 0);
  doc.line(left, y - 2, right, y - 2);
  y += 1.5;
  drawTotalRow("Nouveau Solde:", formatMoney(invoice.nouveauSolde, invoice.currency), true);

  y += 3;
  doc.setLineDashPattern([1, 1], 0);
  doc.line(left, y, right, y);
  y += 5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.text("Merci pour votre confiance !", center, y, { align: "center" });
  y += 3.8;
  doc.setFontSize(6.5);
  doc.text(`Imprimé le: ${new Date().toLocaleString("fr-FR")}`, center, y, { align: "center" });

  return doc;
}

export async function buildBonDeVentePdfAsync(
  invoice: InvoiceRecord,
  storeMeta: BonStoreMeta = DEFAULT_BON_STORE_META,
): Promise<jsPDF> {
  const rendered = await renderBonCanvasToPdf(invoice, storeMeta);
  if (rendered) return rendered;
  return buildBonDeVentePdf(invoice, storeMeta);
}

export function buildBonDeVenteWhatsappUrl(
  invoice: InvoiceRecord,
  storeMeta: BonStoreMeta = DEFAULT_BON_STORE_META,
): string {
  const digits = invoice.customerPhone.replace(/\D/g, "");
  const intlDigits = digits.startsWith("0") ? `213${digits.slice(1)}` : digits;
  const shopDigits = storeMeta.phone.replace(/\D/g, "");
  const fallbackWa = shopDigits.length >= 8 ? shopDigits : ADMIN_WHATSAPP_NUMBER;
  const text = encodeURIComponent(
    `Bonjour ${invoice.customerName},\n${storeMeta.name}\nVoici votre Bon de Vente N° ${invoice.factureNumber}\nAncien Solde: ${formatMoney(invoice.ancienSolde, invoice.currency)}\nTotal: ${formatMoney(invoice.totalAmount, invoice.currency)}\nVersement: ${formatMoney(invoice.versement, invoice.currency)}\nNouveau Solde: ${formatMoney(invoice.nouveauSolde, invoice.currency)}\nMerci pour votre confiance !`,
  );
  return `https://wa.me/${intlDigits.length >= 8 ? intlDigits : fallbackWa}?text=${text}`;
}

export async function shareOrDownloadBonPdf(
  invoice: InvoiceRecord,
  storeMeta: BonStoreMeta = DEFAULT_BON_STORE_META,
): Promise<{ status: "shared" | "downloaded"; whatsappUrl: string }> {
  const doc = await buildBonDeVentePdfAsync(invoice, storeMeta);
  const fileName = `Bon-de-Vente-${invoice.factureNumber}.pdf`;
  const whatsappUrl = buildBonDeVenteWhatsappUrl(invoice, storeMeta);
  const blob = doc.output("blob");
  const file = new File([blob], fileName, { type: "application/pdf" });

  if (
    typeof navigator !== "undefined" &&
    navigator.canShare &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: `Bon de Vente ${invoice.factureNumber}`,
        text: `${storeMeta.name} — Facture N° ${invoice.factureNumber} — Total: ${formatMoney(invoice.totalAmount, invoice.currency)} | Nouveau Solde: ${formatMoney(invoice.nouveauSolde, invoice.currency)}`,
        files: [file],
      });
      return { status: "shared", whatsappUrl };
    } catch {
      // fallback to download
    }
  }

  doc.save(fileName);
  return { status: "downloaded", whatsappUrl };
}
