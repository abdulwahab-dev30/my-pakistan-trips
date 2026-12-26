import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PublicTour } from '../hooks/usePublishedTours';
import TourCard from './TourCard';

export const priceNotice = 'Prices are shown before discounts. Our team will confirm your final price when you book.';

export function Tours({ tours }: { tours: PublicTour[] | null }) {
  return (
    <section
      id="tours"
      aria-labelledby="tour-heading"
      className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
        <div>
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            <span className="h-px w-9 bg-emerald-300" /> Tour packages
          </p>
          <h2 id="tour-heading" className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Choose your <em className="font-serif font-normal text-emerald-200">next trip</em>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300">{priceNotice}</p>
        </div>
        <Link
          to="/tours"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition hover:border-emerald-200 hover:text-emerald-200"
        >
          View all tours <ArrowRight size={17} />
        </Link>
      </div>
      {tours === null ? (
        <p role="status">Loading tour packages…</p>
      ) : tours.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.slice(0, 6).map((tour, index) => (
            <TourCard key={tour.slug} tour={tour} index={index} />
          ))}
        </div>
      ) : (
        <p className="text-slate-300">
          No tours are available right now.{' '}
          <a href="#contact" className="text-emerald-300 underline">
            Contact our team
          </a>
        </p>
      )}
    </section>
  );
}

export default Tours;
