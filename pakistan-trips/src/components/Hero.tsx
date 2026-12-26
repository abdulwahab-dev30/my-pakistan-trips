import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { supabase, supabaseConfigured } from '../lib/supabase';
import type { PublicTour } from '../hooks/usePublishedTours';
import TourImage, { sizedPhoto } from './TourImage';
import fallbackImage from '../assets/hero-bg.webp';

type Artwork = { background_image_url: string; mobile_background_image_url?: string };

function Landscape() {
  const [art, setArt] = useState<Artwork | null>(null);
  const [useOriginal, setUseOriginal] = useState(false);

  useEffect(() => {
    if (!supabaseConfigured || !supabase) return;
    let active = true;
    supabase
      .from('hero_content')
      .select('background_image_url,mobile_background_image_url')
      .eq('is_active', true)
      .order('updated_at', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data, error }: { data: Artwork | null; error: unknown }) => {
        if (active && !error && data?.background_image_url) setArt(data);
      });
    return () => {
      active = false;
    };
  }, []);

  const desktop = art?.background_image_url || fallbackImage;
  const mobile = art?.mobile_background_image_url || desktop;
  return (
    <picture className="trip-landscape absolute inset-0">
      <source media="(max-width: 599px)" srcSet={useOriginal ? mobile : sizedPhoto(mobile, 900)} />
      <img
        src={useOriginal ? desktop : sizedPhoto(desktop, 1920)}
        alt=""
        fetchPriority="high"
        className="size-full object-cover"
        onError={() => (useOriginal ? setArt(null) : setUseOriginal(true))}
      />
    </picture>
  );
}

function FeaturedTour({ tours }: { tours: PublicTour[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const reducedMotion = useReducedMotion();
  const tour = tours[index] || tours[0];
  const multiple = tours.length > 1;

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    if (reducedMotion || paused || hover || !multiple) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && desktop.matches) setIndex((i) => (i + 1) % tours.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [tours.length, multiple, reducedMotion, paused, hover]);

  if (!tour) return null;
  const step = (distance: number) => {
    setIndex((i) => (i + distance + tours.length) % tours.length);
    setPaused(true);
  };

  return (
    <aside
      aria-label="Featured tours"
      className="hidden w-[340px] max-w-full rounded-2xl border border-white/25 bg-[#072120]/65 p-3 backdrop-blur-md md:block"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="mb-2 flex items-center justify-between pl-1">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-100">Featured tour</span>
        {multiple && (
          <div className="flex items-center gap-1">
            {!reducedMotion && (
              <button
                type="button"
                className="grid size-8 place-items-center rounded-full text-white/80 hover:bg-white/15"
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            )}
            <button
              type="button"
              className="grid size-8 place-items-center rounded-full border border-white/30 hover:bg-white/20"
              onClick={() => step(-1)}
              aria-label="Previous featured tour"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              type="button"
              className="grid size-8 place-items-center rounded-full border border-white/30 hover:bg-white/20"
              onClick={() => step(1)}
              aria-label="Next featured tour"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </div>
      <Link
        to={`/tours/${tour.slug}`}
        className="group flex items-center gap-3 rounded-xl"
        onFocus={() => setPaused(true)}
        aria-label={`View ${tour.title}`}
      >
        <TourImage
          key={tour.slug}
          src={tour.images?.[0]?.src}
          tag={tour.imageTag || tour.images?.[0]?.tag}
          alt=""
          className="size-[74px] shrink-0 rounded-xl object-cover"
          width={240}
        />
        <span className="min-w-0 flex-1" aria-live={paused ? 'polite' : 'off'}>
          <span className="line-clamp-2 text-base font-semibold leading-tight">{tour.title}</span>
          <span className="mt-1 block text-[13px] text-white/80">{tour.duration}</span>
        </span>
        <ArrowUpRight
          size={21}
          className="shrink-0 text-emerald-200 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </Link>
    </aside>
  );
}

export function Hero({ tours }: { tours: PublicTour[] }) {
  const places = new Set(
    tours
      .flatMap((t) => t.mainAttractions || [])
      .map((name) =>
        String(name ?? '')
          .trim()
          .toLowerCase(),
      )
      .filter(Boolean),
  );

  return (
    <section aria-labelledby="trip-heading" className="relative isolate overflow-hidden bg-[#06231f] text-white">
      <Landscape />
      <div className="trip-hero relative mx-auto flex max-w-7xl flex-col justify-end px-5 sm:px-8 lg:px-12">
        <div className="trip-intro md:my-auto">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-100 sm:text-xs">
            <svg
              viewBox="0 0 52 24"
              width="48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 21 14 8l5 5L29 2l9 11 4-4 9 12M12 21l7-8m12 8 7-8M23 9l5 2 2-4 5 3" />
            </svg>
            Guided tours &amp; private trips
          </div>
          <h1 id="trip-heading" className="mt-5 font-semibold">
            Discover{' '}
            <span className="block font-serif font-normal italic">
              Pakistan<span className="text-emerald-300">.</span>
            </span>
          </h1>
          <p className="mt-5 max-w-[26rem] text-[15px] leading-relaxed text-white/95 sm:mt-6 sm:text-lg">
            Explore Hunza’s peaks and Skardu’s lakes with local guides who know the north by heart.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-[13px] font-semibold sm:mt-8 sm:gap-4 sm:text-[15px]">
            <a
              href="#tours"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald-300 px-4 py-3.5 text-[#052f2b] transition-colors hover:bg-emerald-200 sm:px-7 sm:py-4"
            >
              Explore Tours <ArrowDown size={17} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-black/25 px-4 py-3.5 backdrop-blur-sm transition-colors hover:bg-white/20 sm:px-7 sm:py-4"
            >
              Plan Your Trip <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="flex items-end justify-between gap-5 min-[84rem]:pr-12">
          <dl className="trip-stats flex items-center gap-4 border-t border-white/30 pt-4 sm:gap-7 md:pb-1 md:pt-6">
            <div>
              <dt>Traveller rating</dt>
              <dd>
                <Star className="size-4 fill-amber-300 text-amber-300 sm:size-5" aria-hidden="true" /> 4.8/5
              </dd>
            </div>
            {!!tours.length && (
              <div>
                <dt>Tour packages</dt>
                <dd>{tours.length}</dd>
              </div>
            )}
            {!!places.size && (
              <div>
                <dt>Highlights</dt>
                <dd>{places.size}</dd>
              </div>
            )}
          </dl>
          <FeaturedTour tours={tours} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
