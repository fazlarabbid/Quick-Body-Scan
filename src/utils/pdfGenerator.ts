import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

/**
 * Ensures web fonts are fully loaded before capturing canvases to prevent layout shifts or font missing issues.
 * Uses a safe race timer so it never blocks or hangs in constrained browser environments.
 */
async function ensureFontsReady(): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 800)),
      ]);
    } catch (e) {
      console.warn('Font loading check non-critical warning:', e);
    }
  }
}

/**
 * Triggers a file download using standard Blob and object URL for iframe/mobile safety.
 */
function triggerBlobDownload(blob: Blob, filename: string): void {
  if (typeof window === 'undefined') return;

  // 1. msSaveOrOpenBlob support
  if ((window.navigator as any)?.msSaveOrOpenBlob) {
    (window.navigator as any).msSaveOrOpenBlob(blob, filename);
    return;
  }

  // 2. Standard Blob download link
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.setAttribute('download', filename);
  link.style.display = 'none';
  link.style.position = 'fixed';
  link.style.left = '-9999px';
  link.style.top = '-9999px';
  document.body.appendChild(link);
  
  try {
    link.click();
  } catch {
    link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
  }

  setTimeout(() => {
    if (document.body.contains(link)) {
      document.body.removeChild(link);
    }
    window.URL.revokeObjectURL(url);
  }, 4000);
}

export async function generatePdfGuide(language: 'en' | 'bn' = 'en'): Promise<void> {
  await ensureFontsReady();

  const pageIds = [
    `pdf-page-${language}-1`,
    `pdf-page-${language}-2`,
    `pdf-page-${language}-3`,
    `pdf-page-${language}-4`,
    `pdf-page-${language}-5`,
  ];

  const pageElements: HTMLElement[] = [];
  for (const id of pageIds) {
    let el = document.getElementById(id);
    if (!el) {
      // Fallback: search for preview page ID if export container element was not found
      const pageNum = id.slice(-1);
      el = document.getElementById(`preview-page-${language}-${pageNum}`);
    }
    if (!el) {
      throw new Error(`PDF page element with id '${id}' not found in document.`);
    }
    pageElements.push(el);
  }

  // Create standard A4 portrait PDF document (595.28 x 841.89 pt)
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
    compress: true,
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  for (let i = 0; i < pageElements.length; i++) {
    const pageEl = pageElements[i];

    const canvas = await html2canvas(pageEl, {
      scale: 2, // High resolution (2x DPI) for razor-sharp typography and print rendering
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#FFFFFF',
      width: 794,
      height: 1123,
      windowWidth: 794,
      windowHeight: 1123,
      x: 0,
      y: 0,
      scrollX: 0,
      scrollY: 0,
      onclone: (clonedDoc) => {
        // Ensure root export container is rendered cleanly at 0,0
        const root = clonedDoc.getElementById('pdf-export-root');
        if (root) {
          root.style.position = 'absolute';
          root.style.left = '0';
          root.style.top = '0';
          root.style.margin = '0';
          root.style.padding = '0';
          root.style.opacity = '1';
          root.style.visibility = 'visible';
          root.style.display = 'block';
          root.style.backgroundColor = '#FFFFFF';
        }

        // Hide all sibling pages so the target page sits exactly at document (0,0) with no scroll or offset shift
        const allPages = clonedDoc.querySelectorAll('.qbs-page, .qbs-bn-page');
        allPages.forEach((p) => {
          const el = p as HTMLElement;
          if (el.id === pageEl.id) {
            el.style.display = 'flex';
            el.style.visibility = 'visible';
            el.style.opacity = '1';
            el.style.margin = '0';
            el.style.border = 'none';
            el.style.boxShadow = 'none';
            el.style.width = '794px';
            el.style.height = '1123px';
            el.style.minHeight = '1123px';
            el.style.maxHeight = '1123px';
            el.style.boxSizing = 'border-box';
          } else {
            el.style.display = 'none';
          }
        });
      },
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.92);
    if (i > 0) {
      pdf.addPage();
    }
    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
  }

  // Generate File and Trigger Download
  const langSuffix = language === 'bn' ? 'Bangla' : 'English';
  const dateStr = new Date().toISOString().slice(0, 10);
  const filename = `QuickBodyScan_${langSuffix}_5Page_Report_${dateStr}.pdf`;

  try {
    pdf.save(filename);
  } catch (saveErr) {
    console.warn('pdf.save encountered error, using Blob trigger fallback:', saveErr);
    const pdfBlob = pdf.output('blob');
    triggerBlobDownload(pdfBlob, filename);
  }
}

export async function generateJpgGuide(language: 'en' | 'bn' = 'en', pageNum?: number): Promise<void> {
  await ensureFontsReady();

  const targetPages = pageNum
    ? [pageNum]
    : [1, 2, 3, 4, 5];

  const langSuffix = language === 'bn' ? 'Bangla' : 'English';
  const dateStr = new Date().toISOString().slice(0, 10);

  for (const p of targetPages) {
    let pageEl = document.getElementById(`pdf-page-${language}-${p}`);
    if (!pageEl) {
      pageEl = document.getElementById(`preview-page-${language}-${p}`);
    }
    if (!pageEl) continue;

    const canvas = await html2canvas(pageEl, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#FFFFFF',
      width: 794,
      height: 1123,
      windowWidth: 794,
      windowHeight: 1123,
      x: 0,
      y: 0,
      scrollX: 0,
      scrollY: 0,
      onclone: (clonedDoc) => {
        const root = clonedDoc.getElementById('pdf-export-root');
        if (root) {
          root.style.position = 'absolute';
          root.style.left = '0';
          root.style.top = '0';
          root.style.margin = '0';
          root.style.padding = '0';
          root.style.opacity = '1';
          root.style.visibility = 'visible';
          root.style.display = 'block';
          root.style.backgroundColor = '#FFFFFF';
        }

        const allPages = clonedDoc.querySelectorAll('.qbs-page, .qbs-bn-page');
        allPages.forEach((p) => {
          const el = p as HTMLElement;
          if (el.id === pageEl.id) {
            el.style.display = 'flex';
            el.style.visibility = 'visible';
            el.style.opacity = '1';
            el.style.margin = '0';
            el.style.border = 'none';
            el.style.boxShadow = 'none';
            el.style.width = '794px';
            el.style.height = '1123px';
            el.style.minHeight = '1123px';
            el.style.maxHeight = '1123px';
            el.style.boxSizing = 'border-box';
          } else {
            el.style.display = 'none';
          }
        });
      },
    });

    const jpgDataUrl = canvas.toDataURL('image/jpeg', 0.92);
    
    // Convert data URL to Blob for reliable cross-browser download
    const byteString = atob(jpgDataUrl.split(',')[1]);
    const mimeString = jpgDataUrl.split(',')[0].split(':')[1].split(';')[0];
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], { type: mimeString });

    const filename = `QuickBodyScan_${langSuffix}_Page_${p}_${dateStr}.jpg`;
    triggerBlobDownload(blob, filename);

    // Brief delay between multi-image downloads
    if (targetPages.length > 1) {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
}



