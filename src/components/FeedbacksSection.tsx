import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { FeedbackItem, JanaMakeupConfig } from '../config/siteConfig';

interface FeedbacksSectionProps {
  section: JanaMakeupConfig['feedbacksSection'];
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.5;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function getTouchDistance(t1: React.Touch, t2: React.Touch) {
  const dx = t1.clientX - t2.clientX;
  const dy = t1.clientY - t2.clientY;
  return Math.hypot(dx, dy);
}

function FeedbackCard({
  item,
  onOpen,
}: {
  item: FeedbackItem;
  onOpen: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ampliar ${item.alt}`}
      className="group relative snap-start shrink-0 w-[192px] aspect-[2/3] rounded-[20px] overflow-hidden border border-[#B88D2E]/32 bg-white shadow-[0_10px_24px_-14px_rgba(124,87,16,0.22)] transition-all duration-200 hover:border-[#9A6E18]/60 hover:shadow-[0_14px_28px_-14px_rgba(124,87,16,0.3)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B1E]"
    >
      {!imgFailed ? (
        <img
          src={item.imageUrl}
          alt={item.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full bg-[radial-gradient(circle_at_50%_26%,rgba(201,157,54,0.14),rgba(255,255,255,0.98)_72%)] flex flex-col items-center justify-center gap-2 text-[#9A6E18]">
          <ImageIcon className="w-6 h-6" strokeWidth={1.3} aria-hidden="true" />
        </div>
      )}

      {/* Indicador discreto de ampliação sem cobrir o texto da imagem */}
      <div className="pointer-events-none absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/45 border border-[#F0D88F]/45 backdrop-blur-sm flex items-center justify-center text-[#F5E4AE]">
        <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.9} aria-hidden="true" />
      </div>
    </button>
  );
}

export function FeedbacksSection({ section }: FeedbacksSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(MIN_ZOOM);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const pinchStateRef = useRef<{
    initialDistance: number;
    initialZoom: number;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const items = section.items;
  const isOpen = activeIndex !== null;

  const clampOffset = useCallback(
    (x: number, y: number, scale: number) => {
      if (scale <= MIN_ZOOM) return { x: 0, y: 0 };
      const rect = viewportRef.current?.getBoundingClientRect();
      const maxX = rect ? (rect.width * (scale - 1)) / 2 : 180 * (scale - 1);
      const maxY = rect ? (rect.height * (scale - 1)) / 2 : 240 * (scale - 1);
      return {
        x: clamp(x, -maxX, maxX),
        y: clamp(y, -maxY, maxY),
      };
    },
    [],
  );

  const resetZoom = useCallback(() => {
    setZoom(MIN_ZOOM);
    setOffset({ x: 0, y: 0 });
  }, []);

  const applyZoom = useCallback(
    (nextZoom: number) => {
      const clamped = clamp(Number(nextZoom.toFixed(2)), MIN_ZOOM, MAX_ZOOM);
      setZoom(clamped);
      setOffset((prev) =>
        clamped <= MIN_ZOOM ? { x: 0, y: 0 } : clampOffset(prev.x, prev.y, clamped),
      );
    },
    [clampOffset],
  );

  const handleClose = useCallback(() => {
    setActiveIndex(null);
    resetZoom();
  }, [resetZoom]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length,
    );
    resetZoom();
  }, [items.length, resetZoom]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length,
    );
    resetZoom();
  }, [items.length, resetZoom]);

  const handleZoomIn = useCallback(() => {
    applyZoom(zoom + ZOOM_STEP);
  }, [applyZoom, zoom]);

  const handleZoomOut = useCallback(() => {
    applyZoom(zoom - ZOOM_STEP);
  }, [applyZoom, zoom]);

  const handleImageClick = useCallback(
    (e: React.MouseEvent<HTMLImageElement>) => {
      e.stopPropagation();
      if (suppressClickRef.current) {
        suppressClickRef.current = false;
        return;
      }

      if (zoom > MIN_ZOOM) {
        resetZoom();
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      const targetZoom = 2;
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);

      setZoom(targetZoom);
      setOffset(clampOffset(-relX * (targetZoom - 1), -relY * (targetZoom - 1), targetZoom));
    },
    [clampOffset, resetZoom, zoom],
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLImageElement>) => {
      if (zoom <= MIN_ZOOM || e.pointerType === 'touch') return;
      e.preventDefault();
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
      dragStateRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        originX: offset.x,
        originY: offset.y,
        moved: false,
      };
    },
    [offset.x, offset.y, zoom],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLImageElement>) => {
      const drag = dragStateRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (Math.hypot(dx, dy) > 4) {
        drag.moved = true;
      }
      setOffset(clampOffset(drag.originX + dx, drag.originY + dy, zoom));
    },
    [clampOffset, zoom],
  );

  const handlePointerUp = useCallback((e: React.PointerEvent<HTMLImageElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    if (drag.moved) {
      suppressClickRef.current = true;
    }
    dragStateRef.current = null;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }, []);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length === 2) {
        dragStateRef.current = null;
        setIsDragging(true);
        pinchStateRef.current = {
          initialDistance: getTouchDistance(e.touches[0], e.touches[1]),
          initialZoom: zoom,
        };
      } else if (e.touches.length === 1 && zoom > MIN_ZOOM) {
        const touch = e.touches[0];
        setIsDragging(true);
        dragStateRef.current = {
          pointerId: -1,
          startX: touch.clientX,
          startY: touch.clientY,
          originX: offset.x,
          originY: offset.y,
          moved: false,
        };
      }
    },
    [offset.x, offset.y, zoom],
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length === 2 && pinchStateRef.current) {
        const distance = getTouchDistance(e.touches[0], e.touches[1]);
        const ratio = distance / Math.max(pinchStateRef.current.initialDistance, 1);
        applyZoom(pinchStateRef.current.initialZoom * ratio);
        suppressClickRef.current = true;
      } else if (e.touches.length === 1 && dragStateRef.current && zoom > MIN_ZOOM) {
        const touch = e.touches[0];
        const dx = touch.clientX - dragStateRef.current.startX;
        const dy = touch.clientY - dragStateRef.current.startY;
        if (Math.hypot(dx, dy) > 4) {
          dragStateRef.current.moved = true;
        }
        setOffset(
          clampOffset(
            dragStateRef.current.originX + dx,
            dragStateRef.current.originY + dy,
            zoom,
          ),
        );
      }
    },
    [applyZoom, clampOffset, zoom],
  );

  const handleTouchEnd = useCallback(() => {
    if (dragStateRef.current?.moved) {
      suppressClickRef.current = true;
    }
    dragStateRef.current = null;
    pinchStateRef.current = null;
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const node = viewportRef.current;
    if (!node) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const delta = e.deltaY < 0 ? 0.3 : -0.3;
      applyZoom(zoom + delta);
    };

    node.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      node.removeEventListener('wheel', onWheel);
    };
  }, [applyZoom, isOpen, zoom]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose();
      if (event.key === 'ArrowLeft') handlePrev();
      if (event.key === 'ArrowRight') handleNext();
      if (event.key === '+' || event.key === '=') handleZoomIn();
      if (event.key === '-') handleZoomOut();
      if (event.key === '0') resetZoom();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleClose, handleNext, handlePrev, handleZoomIn, handleZoomOut, isOpen, resetZoom]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const zoomPercent = Math.round(zoom * 100);

  return (
    <section id="feedbacks" className="pt-8 pb-7 scroll-mt-6">
      <div className="flex items-end justify-between gap-3 mb-5">
        <h2 className="leading-[1.12] text-balance min-w-0">
          <span className="font-sans text-[17px] font-light tracking-[0.02em] text-[#211B14]">
            {section.titlePrefix}{' '}
          </span>
          <span className="font-serif italic text-[27px] font-medium tracking-[0.015em] gold-text-gradient">
            {section.titleHighlight}
          </span>
        </h2>

        <button
          type="button"
          onClick={() => {
            resetZoom();
            setActiveIndex(0);
          }}
          className="shrink-0 whitespace-nowrap min-h-[36px] inline-flex items-center gap-0.5 text-[12.5px] font-semibold text-[#8A6314] hover:text-[#6E4D0D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A87B1E] rounded-md px-1"
        >
          <span>{section.viewAllLabel}</span>
          <ChevronRight className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>

      {/* Galeria horizontal com rolagem suave */}
      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-1">
        {items.map((item, index) => (
          <FeedbackCard
            key={item.id}
            item={item}
            onOpen={() => {
              resetZoom();
              setActiveIndex(index);
            }}
          />
        ))}
      </div>

      {/* Visualizador ampliado com zoom e arraste para leitura completa dos depoimentos */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Feedback ampliado"
          onClick={handleClose}
          className="fixed inset-0 z-50 bg-[#1B160F]/88 backdrop-blur-sm flex flex-col items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] flex flex-col items-center gap-3"
          >
            {/* Barra superior com contador, controles de zoom e botão fechar */}
            <div className="w-full flex items-center justify-between gap-2 text-[#FAF8F4]">
              <span className="text-[12.5px] font-medium tracking-[0.04em] tabular-nums text-[#F0D88F]">
                {activeIndex + 1} / {items.length}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Diminuir zoom"
                  className="w-9 h-9 rounded-full bg-white/12 border border-[#F0D88F]/35 text-[#FAF8F4] flex items-center justify-center hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D88F]"
                >
                  <ZoomOut className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={resetZoom}
                  aria-label={zoom > MIN_ZOOM ? 'Restaurar zoom para 100%' : 'Zoom atual 100%'}
                  className="min-w-[52px] h-9 px-2 rounded-full bg-white/12 border border-[#F0D88F]/35 text-[11.5px] font-medium tabular-nums text-[#F0D88F] flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D88F]"
                >
                  {zoomPercent}%
                </button>

                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Aumentar zoom"
                  className="w-9 h-9 rounded-full bg-white/12 border border-[#F0D88F]/35 text-[#FAF8F4] flex items-center justify-center hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D88F]"
                >
                  <ZoomIn className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Fechar visualização"
                  className="ml-1 w-10 h-10 rounded-full bg-white/12 border border-[#F0D88F]/35 text-[#FAF8F4] flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D88F]"
                >
                  <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Área da imagem com suporte a toque/clique, pinça e arraste */}
            <div
              ref={viewportRef}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="relative w-full flex items-center justify-center overflow-hidden rounded-[18px] border border-[#C99D36]/40 bg-black/25 shadow-[0_24px_50px_rgba(0,0,0,0.45)] touch-none select-none"
            >
              <img
                src={activeItem.imageUrl}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                draggable={false}
                onClick={handleImageClick}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{
                  transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
                }}
                className={`max-h-[72vh] w-auto max-w-full object-contain origin-center ${
                  isDragging ? '' : 'transition-transform duration-200 ease-out'
                } ${
                  zoom > MIN_ZOOM
                    ? 'cursor-grab active:cursor-grabbing'
                    : 'cursor-zoom-in'
                }`}
              />
            </div>

            {/* Controles anterior / próximo */}
            <div className="flex items-center justify-center gap-4 pt-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Feedback anterior"
                className="w-11 h-11 rounded-full bg-white/12 border border-[#F0D88F]/35 text-[#FAF8F4] flex items-center justify-center hover:bg-white/20 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D88F]"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Próximo feedback"
                className="w-11 h-11 rounded-full bg-white/12 border border-[#F0D88F]/35 text-[#FAF8F4] flex items-center justify-center hover:bg-white/20 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D88F]"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
