import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

const PDF_PAGE_WIDTH_MM = 210;
const PDF_PAGE_HEIGHT_MM = 297;
const PDF_MARGIN_MM = 10;
const CONTENT_WIDTH_MM = PDF_PAGE_WIDTH_MM - PDF_MARGIN_MM * 2;
const CONTENT_HEIGHT_MM = PDF_PAGE_HEIGHT_MM - PDF_MARGIN_MM * 2;
const RENDER_WIDTH_PX = 820;

const PDF_STYLES = `
  .pdf-capture-root {
    box-sizing: border-box;
    width: ${RENDER_WIDTH_PX}px;
    padding: 18px;
    background: #ffffff;
    color: #000000;
    font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
    font-size: 11.5px;
    line-height: 1.5;
  }
  .pdf-capture-root.pdf-lang-ar {
    font-family: "Noto Naskh Arabic", "Amiri", "Traditional Arabic", "Segoe UI", Tahoma, sans-serif !important;
    letter-spacing: 0 !important;
  }
  .pdf-capture-root *,
  .pdf-capture-root *::before,
  .pdf-capture-root *::after {
    box-sizing: border-box;
    color: #000000;
  }
  .pdf-capture-root .font-arabic,
  .pdf-capture-root [lang="ar"] {
    font-family: "Noto Naskh Arabic", "Amiri", "Traditional Arabic", "Segoe UI", Tahoma, sans-serif !important;
    direction: rtl;
    unicode-bidi: isolate;
    font-weight: 600;
    line-height: 2.15;
    letter-spacing: 0 !important;
    word-spacing: 0.08em;
    font-feature-settings: "kern" 1, "liga" 1, "mark" 1, "mkmk" 1;
    text-rendering: optimizeLegibility;
    color: #000000 !important;
  }
  .pdf-capture-root .print-arabic-cell {
    line-height: 2.15 !important;
    font-weight: 600 !important;
  }
  .pdf-capture-root .print-arabic-num {
    font-size: 14px !important;
    font-weight: 600 !important;
    line-height: 1.8 !important;
  }
  .pdf-capture-root .print-section {
    border: 1.2px solid #444444;
    padding: 11px 13px;
    margin-bottom: 12px;
    border-radius: 3px;
    background: #ffffff;
  }
  .pdf-capture-root .print-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 8px;
    font-size: 10.5px;
  }
  .pdf-capture-root.pdf-lang-ar .print-table {
    font-size: 12px;
  }
  .pdf-capture-root .print-table th,
  .pdf-capture-root .print-table td {
    border: 1px solid #555555;
    padding: 6px 7px;
    text-align: center;
    vertical-align: middle;
  }
  .pdf-capture-root .print-table th {
    background: #eaeaea;
    font-weight: 700;
  }
  .pdf-capture-root.pdf-lang-ar .print-table th {
    line-height: 1.85;
  }
  .pdf-capture-root .print-wafq-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 12px;
  }
`;

function buildCloneBlock(node: HTMLElement): HTMLElement[] {
  const table = node.querySelector('table.print-table');
  const tbody = table?.querySelector('tbody');
  const thead = table?.querySelector('thead');
  const rows = tbody ? Array.from(tbody.querySelectorAll('tr')) : [];

  // Split very long breakdown tables so rows are never sliced across PDF pages.
  const MAX_ROWS_PER_CHUNK = 28;
  if (node.dataset.pdfSplit === 'rows' && table && thead && tbody && rows.length > MAX_ROWS_PER_CHUNK) {
    const chunks: HTMLElement[] = [];
    for (let i = 0; i < rows.length; i += MAX_ROWS_PER_CHUNK) {
      const slice = rows.slice(i, i + MAX_ROWS_PER_CHUNK);
      const cloneSection = document.createElement('div');
      cloneSection.className = node.className;
      cloneSection.style.cssText = node.style.cssText;

      if (i === 0) {
        const heading = node.querySelector('strong');
        if (heading) cloneSection.appendChild(heading.cloneNode(true));
      }

      const cloneTable = table.cloneNode(false) as HTMLTableElement;
      cloneTable.appendChild(thead.cloneNode(true));
      const cloneTbody = document.createElement('tbody');
      slice.forEach((tr) => cloneTbody.appendChild(tr.cloneNode(true)));
      cloneTable.appendChild(cloneTbody);
      cloneSection.appendChild(cloneTable);
      chunks.push(cloneSection);
    }
    return chunks;
  }

  return [node.cloneNode(true) as HTMLElement];
}

function appendCanvasToPdf(
  pdf: jsPDF,
  canvas: HTMLCanvasElement,
  cursorYRef: { y: number },
  hasStartedRef: { started: boolean },
) {
  const imgWidthMm = CONTENT_WIDTH_MM;
  const imgHeightMm = (canvas.height * imgWidthMm) / canvas.width;

  if (imgHeightMm <= CONTENT_HEIGHT_MM) {
    if (hasStartedRef.started && cursorYRef.y + imgHeightMm > PDF_PAGE_HEIGHT_MM - PDF_MARGIN_MM) {
      pdf.addPage();
      cursorYRef.y = PDF_MARGIN_MM;
    }
    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', PDF_MARGIN_MM, cursorYRef.y, imgWidthMm, imgHeightMm, undefined, 'FAST');
    cursorYRef.y += imgHeightMm + 3;
    hasStartedRef.started = true;
    return;
  }

  // Fallback vertical slicing if a single non-table block still exceeds one page.
  const pxPerMm = canvas.width / imgWidthMm;
  const maxSlicePx = Math.floor(CONTENT_HEIGHT_MM * pxPerMm);
  let offsetY = 0;

  while (offsetY < canvas.height) {
    if (hasStartedRef.started && cursorYRef.y > PDF_MARGIN_MM + 0.5) {
      pdf.addPage();
      cursorYRef.y = PDF_MARGIN_MM;
    }
    const sliceHeightPx = Math.min(maxSlicePx, canvas.height - offsetY);
    const sliceCanvas = document.createElement('canvas');
    sliceCanvas.width = canvas.width;
    sliceCanvas.height = sliceHeightPx;
    const ctx = sliceCanvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
      ctx.drawImage(canvas, 0, offsetY, canvas.width, sliceHeightPx, 0, 0, canvas.width, sliceHeightPx);
      const sliceHeightMm = (sliceHeightPx * imgWidthMm) / canvas.width;
      const imgData = sliceCanvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', PDF_MARGIN_MM, cursorYRef.y, imgWidthMm, sliceHeightMm, undefined, 'FAST');
      cursorYRef.y += sliceHeightMm + 3;
      hasStartedRef.started = true;
    }
    offsetY += sliceHeightPx;
  }
}

export async function exportReportToPdf(sourceEl: HTMLElement, filename = 'albidayah-report.pdf'): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:fixed;left:-10000px;top:0;z-index:-1;background:#ffffff;pointer-events:none;';

  const styleEl = document.createElement('style');
  styleEl.textContent = PDF_STYLES;
  host.appendChild(styleEl);

  const root = document.createElement('div');
  const isRtl = sourceEl.getAttribute('dir') === 'rtl';
  root.className = `pdf-capture-root${isRtl ? ' pdf-lang-ar' : ''}`;
  root.dir = isRtl ? 'rtl' : 'ltr';
  host.appendChild(root);

  document.body.appendChild(host);

  try {
    const rawBlocks = Array.from(sourceEl.querySelectorAll<HTMLElement>('[data-pdf-block]'));
    const blocks = rawBlocks.length > 0 ? rawBlocks : [sourceEl];

    const expandedBlocks: HTMLElement[] = [];
    for (const block of blocks) {
      expandedBlocks.push(...buildCloneBlock(block));
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const cursorYRef = { y: PDF_MARGIN_MM };
    const hasStartedRef = { started: false };

    for (const blockClone of expandedBlocks) {
      root.innerHTML = '';
      root.appendChild(blockClone);

      // Give the browser a frame to lay out Arabic shaping before capture.
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

      const canvas = await html2canvas(root, {
        scale: 2.5,
        backgroundColor: '#ffffff',
        useCORS: true,
        logging: false,
        windowWidth: RENDER_WIDTH_PX + 40,
      });

      appendCanvasToPdf(pdf, canvas, cursorYRef, hasStartedRef);
    }

    pdf.save(filename);
  } finally {
    host.remove();
  }
}
