import { useEffect, useState } from 'react';
import { getRandomGalleryImage } from '../lib/cloudinaryGallery';
const CLOUD = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'lvv2vfug';
const FALLBACK = 'https://placehold.co/800x600/0f172a/94a3b8?text=Image+Coming+Soon';
const isUnsplash = (value?: string) => Boolean(value && /unsplash\.com/i.test(value));
const isPlaceholder = (value?: string) =>
  !value || value.includes('placehold.co/') || value.includes('Image+Coming+Soon') || isUnsplash(value);
// Only resize original Cloudinary uploads. Keep custom transformations and other hosts intact.
export function sizedPhoto(src: string, width: number) {
  if (!/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/v\d+\//.test(src)) return src;
  return src.replace('/upload/', `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}

export default function TourImage({
  src,
  tag,
  alt,
  width,
  className = '',
  loading = 'lazy',
}: {
  width?: number;
  src?: string;
  tag?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}) {
  const [failed, setFailed] = useState<string>();
  const [resolved, setResolved] = useState(isPlaceholder(src) ? FALLBACK : src!);
  useEffect(() => {
    let cancelled = false;
    if (isUnsplash(src)) {
      getRandomGalleryImage(1200).then((url) => {
        if (!cancelled && url) setResolved(url);
      });
      return () => {
        cancelled = true;
      };
    }
    if (!isPlaceholder(src)) {
      setResolved(src!);
      return () => {
        cancelled = true;
      };
    }
    const imageTag = tag;
    if (!imageTag) {
      setResolved(FALLBACK);
      return () => {
        cancelled = true;
      };
    }
    setResolved(FALLBACK);
    fetch(`https://res.cloudinary.com/${CLOUD}/image/list/${imageTag}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const resources = (data?.resources || []).filter((x: any) => x?.public_id && x?.format && x?.version);
        const item = resources.length ? resources[Math.floor(Math.random() * resources.length)] : null;
        if (!cancelled && item)
          setResolved(
            `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto,w_1200/v${item.version}/${item.public_id}.${item.format}`,
          );
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [src, tag]);
  const optimized = width ? sizedPhoto(resolved, width) : resolved;
  const source = failed === optimized ? resolved : optimized;
  return (
    <img
      src={source}
      alt={alt}
      width="1200"
      height="800"
      loading={loading}
      decoding="async"
      onError={() => {
        if (source !== resolved) setFailed(source);
        else if (resolved !== FALLBACK) setResolved(FALLBACK);
      }}
      className={className}
    />
  );
}
