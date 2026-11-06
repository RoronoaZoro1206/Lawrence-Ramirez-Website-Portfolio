import { useEffect, useRef, useState } from 'react';

interface ImageModalProps {
  src: string;
  alt: string;
  isOpen: boolean;
  onClose: () => void;
}

interface Point {
  x: number;
  y: number;
}

function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function ImageModal({ src, alt, isOpen, onClose }: ImageModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const pointersRef = useRef<Map<number, Point>>(new Map());
  const dragStartRef = useRef<Point>({ x: 0, y: 0 });
  const lastTranslateRef = useRef<Point>({ x: 0, y: 0 });
  const pinchStartRef = useRef<{ distance: number; scale: number }>({ distance: 0, scale: 1 });
  const isDraggingRef = useRef(false);

  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState<Point>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [naturalSize, setNaturalSize] = useState<{ width: number; height: number } | null>(null);

  const clampScale = (value: number): number => Math.min(Math.max(value, 0.1), 8);

  const resetView = () => {
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  };

  const fitToScreen = () => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image || !naturalSize) return;
    const padding = 32;
    const availableWidth = Math.max(container.clientWidth - padding, 1);
    const availableHeight = Math.max(container.clientHeight - padding, 1);
    const fitScale = Math.min(
      availableWidth / naturalSize.width,
      availableHeight / naturalSize.height,
    );
    setScale(clampScale(fitScale));
    setTranslate({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    resetView();
  }, [isOpen, src]);

  useEffect(() => {
    lastTranslateRef.current = translate;
  }, [translate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !isOpen) return;
    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const factor = event.deltaY < 0 ? 1.12 : 0.88;
      setScale((previous) => clampScale(previous * factor));
    };
    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [isOpen]);

  const handleImageLoad = () => {
    const image = imageRef.current;
    if (image) {
      setNaturalSize({ width: image.naturalWidth, height: image.naturalHeight });
    }
    requestAnimationFrame(() => fitToScreen());
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.currentTarget;
    target.setPointerCapture?.(event.pointerId);
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointersRef.current.size === 1) {
      isDraggingRef.current = true;
      setIsDragging(true);
      dragStartRef.current = { x: event.clientX, y: event.clientY };
      lastTranslateRef.current = translate;
    } else if (pointersRef.current.size === 2) {
      isDraggingRef.current = false;
      setIsDragging(false);
      const points = [...pointersRef.current.values()];
      pinchStartRef.current = {
        distance: distance(points[0], points[1]),
        scale,
      };
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(event.pointerId)) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointersRef.current.size === 1 && isDraggingRef.current) {
      setTranslate({
        x: lastTranslateRef.current.x + (event.clientX - dragStartRef.current.x),
        y: lastTranslateRef.current.y + (event.clientY - dragStartRef.current.y),
      });
    } else if (pointersRef.current.size === 2) {
      const points = [...pointersRef.current.values()];
      const currentDistance = distance(points[0], points[1]);
      const ratio = currentDistance / Math.max(pinchStartRef.current.distance, 1);
      setScale(clampScale(pinchStartRef.current.scale * ratio));
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(event.pointerId);
    if (pointersRef.current.size === 0) {
      isDraggingRef.current = false;
      setIsDragging(false);
    } else if (pointersRef.current.size === 1) {
      const remaining = [...pointersRef.current.values()][0];
      isDraggingRef.current = true;
      setIsDragging(true);
      dragStartRef.current = { x: remaining.x, y: remaining.y };
      lastTranslateRef.current = translate;
    }
  };

  if (!isOpen) return null;

  const zoomPercentage = Math.round(scale * 100);

  return (
    <div
      className="image-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <div className="image-modal-content" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="image-modal-close"
          onClick={onClose}
          aria-label="Close image preview"
        >
          ×
        </button>

        <div
          ref={containerRef}
          className={`image-modal-viewport ${isDragging ? 'is-dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <img
            ref={imageRef}
            src={src}
            alt={alt}
            className="image-modal-image"
            draggable={false}
            onLoad={handleImageLoad}
            style={{
              transform: `translate(${translate.x}px, ${translate.y}px) scale(${scale})`,
            }}
          />
        </div>

        <div className="image-modal-toolbar" onClick={(event) => event.stopPropagation()}>
          <button
            type="button"
            onClick={() => setScale((previous) => clampScale(previous / 1.25))}
            aria-label="Zoom out"
          >
            −
          </button>
          <span className="image-modal-percentage" aria-live="polite">
            {zoomPercentage}%
          </span>
          <button
            type="button"
            onClick={() => setScale((previous) => clampScale(previous * 1.25))}
            aria-label="Zoom in"
          >
            +
          </button>
          <button type="button" onClick={fitToScreen}>
            Fit to Screen
          </button>
          <button
            type="button"
            onClick={() => {
              setScale(1);
              setTranslate({ x: 0, y: 0 });
            }}
          >
            100% / Actual Size
          </button>
          <button type="button" onClick={fitToScreen}>
            Reset Zoom
          </button>
        </div>
      </div>
    </div>
  );
}
