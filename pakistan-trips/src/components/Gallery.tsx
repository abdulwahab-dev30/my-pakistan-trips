import React, { useCallback, useEffect, useRef, useState } from 'react';
import PhotoViewer from './PhotoViewer';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { supabase, supabaseConfigured } from '../lib/supabase';

interface CloudinaryImage {
  public_id: string;
  secure_url: string;
}

export const Gallery: React.FC = () => {
  const [images, setImages] = useState<CloudinaryImage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const cloudName = 'lvv2vfug';

  useEffect(() => {
    const controller = new AbortController();
    const fetchGalleryImages = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://res.cloudinary.com/${cloudName}/image/list/gallery.json`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Gallery request failed with status ${response.status}`);
        const data = await response.json();
        const resources: CloudinaryImage[] = (data.resources ?? []).map(
          (item: { public_id: string; version: number; format: string }) => ({
            public_id: item.public_id,
            secure_url: `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto,w_1800/v${item.version}/${item.public_id}.${item.format}`,
          }),
        );
        if (supabaseConfigured && supabase) {
          const { data: setting } = await supabase
            .from('gallery_settings')
            .select('image_order')
            .eq('id', 1)
            .maybeSingle();
          const order: string[] = Array.isArray(setting?.image_order) ? setting.image_order : [];
          const byId = new Map(resources.map((image) => [image.public_id, image]));
          const ordered = order.map((id) => byId.get(id)).filter((image): image is CloudinaryImage => !!image);
          const orderedIds = new Set(ordered.map((image) => image.public_id));
          setImages([...ordered, ...resources.filter((image) => !orderedIds.has(image.public_id))]);
        } else {
          setImages(resources);
        }
      } catch (error) {
        if (!controller.signal.aborted) console.error('Error fetching Cloudinary gallery images:', error);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    fetchGalleryImages();
    return () => controller.abort();
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (images.length) setCurrentIndex((nextIndex + images.length) % images.length);
    },
    [images.length],
  );
  const handlePrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);
  const handleNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);

  const onTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchStartY.current = event.touches[0]?.clientY ?? null;
  };
  const onTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    const deltaY = (event.changedTouches[0]?.clientY ?? touchStartY.current) - touchStartY.current;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const photos = images.map((image, i) => ({
    src: image.secure_url,
    alt: 'My Pakistan Trips group photo ' + (i + 1),
  }));
  const visible = Array.from(
    { length: Math.min(5, images.length) },
    (_, offset) => (currentIndex + offset) % images.length,
  );

  return (
    <section
      id="gallery"
      className="mx-auto max-w-7xl px-5 py-16 text-white sm:px-8 lg:px-12 lg:py-24"
      aria-labelledby="gallery-title"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            <span className="h-px w-9 bg-emerald-300" /> Photo journal
          </p>
          <h2 id="gallery-title" className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            On the <em className="font-serif font-normal text-emerald-200">road</em>
          </h2>
        </div>
        {images.length > 1 && (
          <div className="flex items-center gap-3">
            <span aria-live="polite" className="mr-2 text-sm tabular-nums text-slate-300">
              {currentIndex + 1} / {images.length}
            </span>
            <button type="button" onClick={handlePrev} aria-label="Previous gallery image" className="photo-control">
              <ChevronLeft size={19} />
            </button>
            <button type="button" onClick={handleNext} aria-label="Next gallery image" className="photo-control">
              <ChevronRight size={19} />
            </button>
          </div>
        )}
      </div>
      {loading ? (
        <p role="status" className="py-16 text-slate-300">
          Loading photos…
        </p>
      ) : images.length ? (
        <div
          className={`journal-grid journal-count-${visible.length}`}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {visible.map((index, i) => (
            <button
              key={images[index].public_id}
              type="button"
              aria-label={'Open gallery photo ' + (index + 1)}
              onClick={() => setViewer(index)}
              className="group relative isolate overflow-hidden rounded-2xl bg-slate-900"
            >
              <img
                alt=""
                src={images[index].secure_url.replace('w_1800/', i === 0 ? 'c_limit,w_1100/' : 'c_limit,w_640/')}
                draggable={false}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
              <span
                className={`absolute bottom-3 right-3 rounded-full bg-black/55 p-2 text-white transition group-hover:opacity-100 group-focus-visible:opacity-100 ${i === 0 ? '' : 'opacity-0'}`}
              >
                <Expand size={16} />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <p className="text-slate-300">Trip photos are currently unavailable.</p>
      )}
      {viewer !== null && <PhotoViewer photos={photos} initial={viewer} onDismiss={() => setViewer(null)} />}
    </section>
  );
};
export default Gallery;
