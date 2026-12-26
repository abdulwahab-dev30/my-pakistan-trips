import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock3, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getPublishedInternationalTours, type InternationalTour } from '../lib/internationalTourRepository';

export default function InternationalToursSection() {
  const reducedMotion = useReducedMotion();
  const [tours, setTours] = useState<InternationalTour[]>([]);
  useEffect(() => {
    let active = true;
    getPublishedInternationalTours().then((data) => {
      if (active) setTours(data);
    });
    return () => {
      active = false;
    };
  }, []);
  if (!tours.length) return null;
  const single = tours.length === 1;
  return (
    <section id="international-tours" className="relative overflow-hidden bg-slate-900 py-16 lg:py-24 text-white">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-8">
          <span className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-emerald-300">
            <Globe2 size={16} /> For foreign visitors
          </span>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Visit Pakistan <em className="font-serif font-normal text-emerald-200">from abroad</em>
          </h2>
        </div>
        <div className={single ? '' : 'grid gap-6 md:grid-cols-2 lg:grid-cols-3'}>
          {tours.slice(0, 6).map((tour, index) => (
            <motion.article
              key={tour.id || tour.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.04, 0.2) }}
              className={`flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-slate-950/70 transition hover:border-emerald-300/50 ${single ? 'md:flex-row' : ''}`}
            >
              <div className={`relative overflow-hidden bg-slate-800 ${single ? 'min-h-56 md:w-1/2' : 'h-52'}`}>
                <img
                  src={tour.images?.[0]?.src || 'https://placehold.co/800x600/0f172a/94a3b8?text=Pakistan+Tour'}
                  alt={tour.images?.[0]?.alt || tour.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 hover:scale-105"
                />
                {tour.label !== tour.title && (
                  <span className="absolute left-4 top-4 rounded-full border border-emerald-300/30 bg-slate-950/85 px-3 py-1.5 text-xs font-bold text-emerald-300">
                    {tour.label || 'Foreign visitor package'}
                  </span>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center p-6 lg:p-8">
                <div className="flex items-center gap-2 text-xs text-emerald-400">
                  <Clock3 className="h-3.5 w-3.5" />
                  {tour.duration_days} days · {tour.duration_nights} nights
                </div>
                <h3 className="mt-3 text-2xl font-semibold">{tour.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{tour.overview}</p>
                <p className="mt-4 text-lg font-bold text-emerald-400">
                  From US$ {Number(tour.price_usd || 0).toLocaleString('en-US')}{' '}
                  <span className="text-xs font-medium text-slate-400">/ person</span>
                </p>
                <Link
                  to={'/international-tours/' + tour.slug}
                  className="mt-5 inline-flex items-center justify-between rounded-xl bg-emerald-300/10 px-4 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-300 hover:text-slate-950"
                >
                  View package details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/international-tours"
            className="inline-flex items-center gap-2 font-semibold text-emerald-400 hover:text-emerald-300"
          >
            Explore all packages for foreign visitors <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
