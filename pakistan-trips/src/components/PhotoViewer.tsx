import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type Props = {
  photos: { src: string; alt?: string }[];
  initial: number;
  onDismiss: () => void;
};

export default function PhotoViewer({ photos, initial, onDismiss }: Props) {
  const modal = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(initial);
  const [missing, setMissing] = useState(false);
  const activeIndex = index < photos.length ? index : 0;
  const photo = photos[activeIndex];
  useEffect(() => {
    const dialog = modal.current!;
    dialog.showModal();
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = prior;
    };
  }, []);
  function move(step: number) {
    setMissing(false);
    setIndex((i) => (i + step + photos.length) % photos.length);
  }
  return (
    <dialog
      ref={modal}
      aria-label="Photo viewer"
      onCancel={onDismiss}
      className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-[#020b11]/95"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
    >
      <div className="flex h-full flex-col gap-3 p-4 sm:p-7">
        <div className="flex items-center justify-between">
          <span className="text-sm tabular-nums" aria-live="polite">
            {activeIndex + 1} / {photos.length}
          </span>
          <button type="button" onClick={onDismiss} aria-label="Close photo" className="photo-control">
            <X size={22} />
          </button>
        </div>
        <div
          className="grid min-h-0 flex-1 touch-pan-y place-items-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) onDismiss();
          }}
          onTouchStart={(e) => {
            touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current.x,
              dy = e.changedTouches[0].clientY - touch.current.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) move(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          {missing ? (
            <p>This photo is unavailable.</p>
          ) : (
            <img
              key={photo.src}
              className="max-h-[calc(100dvh-11rem)] max-w-full rounded-lg object-contain"
              src={photo.src}
              alt={photo.alt || 'Tour photo ' + (activeIndex + 1)}
              onError={() => setMissing(true)}
            />
          )}
        </div>
        {photos.length > 1 && (
          <div className="flex justify-center gap-4">
            <button type="button" className="photo-control" onClick={() => move(-1)} aria-label="Previous photo">
              <ChevronLeft />
            </button>
            <button type="button" className="photo-control" onClick={() => move(1)} aria-label="Next photo">
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
