import { useCallback, useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import { ChevronLeft, ChevronRight, ExternalLink, Loader2, ZoomIn, ZoomOut } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface CatalogPdfViewerProps {
  url: string;
  title: string;
}

interface PdfPageCanvasProps {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  targetWidth: number;
  onBecomeVisible: (pageNumber: number) => void;
}

function PdfPageCanvas({ pdf, pageNumber, targetWidth, onBecomeVisible }: PdfPageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [shouldRender, setShouldRender] = useState(pageNumber <= 2);
  const [rendered, setRendered] = useState(false);
  const [aspectRatio, setAspectRatio] = useState(841.89 / 595.28);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldRender(true);
          }
        }
      },
      { rootMargin: '700px 0px' }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            onBecomeVisible(pageNumber);
          }
        }
      },
      { threshold: [0.45, 0.7] }
    );

    preloadObserver.observe(node);
    activeObserver.observe(node);

    return () => {
      preloadObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [pageNumber, onBecomeVisible]);

  useEffect(() => {
    if (!shouldRender || targetWidth <= 0) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;

    async function drawPage() {
      try {
        const page = await pdf.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        setAspectRatio(baseViewport.height / baseViewport.width);

        const cssScale = targetWidth / baseViewport.width;
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: cssScale });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        const context = canvas.getContext('2d');
        if (!context) return;

        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const transform =
          outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined;

        renderTask = page.render({
          canvasContext: context,
          canvas,
          transform,
          viewport,
        });

        await renderTask.promise;
        if (!cancelled) {
          setRendered(true);
        }
      } catch (err) {
        if (
          err &&
          typeof err === 'object' &&
          'name' in err &&
          err.name === 'RenderingCancelledException'
        ) {
          return;
        }
      }
    }

    drawPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdf, pageNumber, targetWidth, shouldRender]);

  const estimatedHeight = Math.round(targetWidth * aspectRatio);

  return (
    <div
      ref={wrapperRef}
      data-pdf-page={pageNumber}
      style={{
        width: `${Math.floor(targetWidth)}px`,
        minHeight: rendered ? undefined : `${estimatedHeight}px`,
      }}
      className="relative mx-auto bg-white rounded-lg overflow-hidden shadow-[0_14px_34px_-14px_rgba(9,26,52,0.22)] border border-[#B08A60]/25 flex items-center justify-center"
    >
      {!rendered && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#FAF7F1] text-navy/60">
          <Loader2 className="w-5 h-5 animate-spin text-[#B08A60]" />
          <span className="font-sans text-[12px] tracking-[0.12em] uppercase">
            Rendering Page {pageNumber}
          </span>
        </div>
      )}
      <canvas ref={canvasRef} className="block max-w-full h-auto" />
    </div>
  );
}

export function CatalogPdfViewer({ url, title }: CatalogPdfViewerProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(760);
  const [loadingProgress, setLoadingProgress] = useState<number | null>(0);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const available = el.clientWidth - 24;
      if (available > 0) {
        setContainerWidth(Math.min(available, 840));
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;

    setPdfDoc(null);
    setNumPages(0);
    setCurrentPage(1);
    setLoadError(null);
    setLoadingProgress(0);

    const loadingTask = pdfjsLib.getDocument({
      url,
      rangeChunkSize: 131072,
      disableAutoFetch: true,
    });

    loadingTask.onProgress = ({ loaded, total }: { loaded: number; total: number }) => {
      if (cancelled || !total) return;
      const pct = Math.min(100, Math.round((loaded / total) * 100));
      setLoadingProgress(pct);
    };

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void doc.cleanup();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoadingProgress(null);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadingProgress(null);
          setLoadError('Unable to render preview inline in this browser.');
        }
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [url]);

  const handlePageVisible = useCallback((pageNum: number) => {
    setCurrentPage(pageNum);
  }, []);

  const jumpToPage = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(1, Math.min(numPages || 1, targetPage));
      setCurrentPage(clamped);
      const container = scrollContainerRef.current;
      const pageEl = container?.querySelector<HTMLElement>(`[data-pdf-page="${clamped}"]`);
      if (pageEl) {
        pageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [numPages]
  );

  const pageWidth = Math.max(220, Math.round(containerWidth * zoom));

  return (
    <div
      aria-label={title}
      className="w-full h-[65vh] sm:h-[74vh] rounded-xl bg-stone-deep border border-[#B08A60]/25 flex flex-col overflow-hidden"
    >
      {/* Editorial Controls Bar */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-2.5 bg-[#F2EFE9] border-b border-[#B08A60]/20">
        <div className="flex items-center gap-1.5">
          <IconButton
            size="small"
            aria-label="Previous page"
            disabled={!pdfDoc || currentPage <= 1}
            onClick={() => jumpToPage(currentPage - 1)}
            sx={{ color: '#091A34' }}
          >
            <ChevronLeft className="w-4 h-4" />
          </IconButton>
          <span className="font-sans text-[12px] sm:text-[13px] text-navy font-medium tabular-nums px-1.5">
            {numPages > 0 ? `Page ${currentPage} of ${numPages}` : 'Preparing Catalog'}
          </span>
          <IconButton
            size="small"
            aria-label="Next page"
            disabled={!pdfDoc || currentPage >= numPages}
            onClick={() => jumpToPage(currentPage + 1)}
            sx={{ color: '#091A34' }}
          >
            <ChevronRight className="w-4 h-4" />
          </IconButton>
        </div>

        <div className="flex items-center gap-1">
          <IconButton
            size="small"
            aria-label="Zoom out"
            disabled={!pdfDoc || zoom <= 0.75}
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
            sx={{ color: '#091A34' }}
          >
            <ZoomOut className="w-4 h-4" />
          </IconButton>
          <span className="font-sans text-[12px] text-navy/80 tabular-nums min-w-[46px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <IconButton
            size="small"
            aria-label="Zoom in"
            disabled={!pdfDoc || zoom >= 1.6}
            onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
            sx={{ color: '#091A34' }}
          >
            <ZoomIn className="w-4 h-4" />
          </IconButton>
        </div>
      </div>

      {/* Scrollable Rendered PDF Canvas Pages */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-auto px-3 sm:px-5 py-5 space-y-5"
      >
        {!pdfDoc && !loadError && (
          <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center gap-3 px-4">
            <Loader2 className="w-7 h-7 animate-spin text-[#B08A60]" />
            <p className="font-serif text-[22px] text-navy">
              Loading Official B2B Product Catalog
            </p>
            {loadingProgress !== null && loadingProgress > 0 && (
              <div className="w-56">
                <div className="h-1.5 w-full rounded-full bg-navy/10 overflow-hidden">
                  <div
                    className="h-full bg-[#B08A60] transition-all duration-200"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>
                <p className="mt-1.5 font-sans text-[12px] text-charcoal/70 tabular-nums">
                  {loadingProgress}% loaded
                </p>
              </div>
            )}
          </div>
        )}

        {loadError && (
          <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center gap-4 px-4">
            <p className="font-serif text-[22px] text-navy">
              Catalog Preview Unavailable Inline
            </p>
            <p className="font-sans text-[14px] text-charcoal/75 max-w-md">{loadError}</p>
            <Button
              component="a"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              color="primary"
              endIcon={<ExternalLink className="w-4 h-4" />}
            >
              Open Catalog in New Tab
            </Button>
          </div>
        )}

        {pdfDoc &&
          Array.from({ length: numPages }, (_, index) => (
            <PdfPageCanvas
              key={index + 1}
              pdf={pdfDoc}
              pageNumber={index + 1}
              targetWidth={pageWidth}
              onBecomeVisible={handlePageVisible}
            />
          ))}
      </div>
    </div>
  );
}
