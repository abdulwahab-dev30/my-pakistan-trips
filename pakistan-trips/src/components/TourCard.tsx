import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Clock3, Plane } from 'lucide-react';
import { isFlight, type PublicTour } from '../hooks/usePublishedTours';
import TourImage from './TourImage';

export const tierName = (name: string) =>
  name
    .replace(/_/g, ' ')
    .replace(/4 5 sharing/i, '4–5 sharing')
    .replace(/\b\w/g, (c) => c.toUpperCase());

function priceOrder(value: string | number) {
  const match = String(value)
    .replace(/,/g, '')
    .match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : Infinity;
}

export function orderedRates(tour: PublicTour) {
  const prices = Object.entries(tour.pricingOptions || tour.pricing_options || {})
    .filter(([, value]) => String(value ?? '').trim())
    .sort((a, b) => priceOrder(a[1]) - priceOrder(b[1]));
  // Keep the sharing tier first, as on the detail page. Never mix couple and individual rates.
  const preferred = prices.find(([name]) => /standard[\s_-]+4[\s_–—-]+5[\s_-]+sharing/i.test(name)) || prices[0];
  return preferred ? [preferred, ...prices.filter((row) => row !== preferred)] : [];
}

function Prices({ tour }: { tour: PublicTour }) {
  const [preferred, ...more] = orderedRates(tour);

  if (!preferred) {
    return (
      <p className="text-lg font-semibold text-emerald-300">
        {typeof tour.price === 'number'
          ? `From PKR ${tour.price.toLocaleString('en-PK')} / ${tour.priceNote?.toLowerCase().includes('couple') ? 'couple' : 'person'}`
          : 'Enquire for pricing'}
      </p>
    );
  }

  return (
    <>
      <p className="text-[13px] text-slate-300">{tierName(preferred[0])}</p>
      <p className="mt-0.5 break-words text-xl font-semibold leading-snug tracking-tight text-emerald-300">
        {preferred[1]}
      </p>
      {more.length > 0 && (
        <details className="group/prices mt-2">
          <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-1 text-sm text-slate-200 hover:text-emerald-200 [&::-webkit-details-marker]:hidden">
            <span>
              {more.length} more pricing option{more.length > 1 && 's'}
            </span>
            <ChevronDown size={16} className="transition-transform group-open/prices:rotate-180" />
          </summary>
          <dl className="divide-y divide-white/10 border-t border-white/10">
            {more.map(([name, price]) => (
              <div key={name} className="py-3 text-sm">
                <dt className="text-slate-400">{tierName(name)}</dt>
                <dd className="mt-1 break-words font-medium text-white">{price}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </>
  );
}

type Props = { tour: PublicTour; index: number; heading?: 'h2' | 'h3' };

export default function TourCard({ tour, index, heading: Heading = 'h3' }: Props) {
  const reducedMotion = useReducedMotion();
  const href = `/tours/${tour.slug}`;
  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 60px 0px' }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
      className="group/card flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#0d1929] transition-colors hover:border-emerald-300/50"
    >
      <Link
        to={href}
        aria-label={`View ${tour.title}`}
        className="relative block aspect-[16/10] overflow-hidden bg-slate-800 focus-visible:outline-offset-[-4px]"
      >
        <TourImage
          src={tour.images?.[0]?.src}
          tag={tour.imageTag || tour.images?.[0]?.tag}
          alt={tour.images?.[0]?.alt || tour.title}
          width={900}
          className="size-full object-cover transition-transform duration-700 motion-safe:group-hover/card:scale-105"
        />
        <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-slate-950/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
          <Clock3 size={14} /> {tour.duration}
        </span>
        {isFlight(tour) && (
          <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-950">
            <Plane size={14} /> By air
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <Heading className="mb-4 break-words text-[1.35rem] font-semibold leading-tight tracking-tight sm:min-h-[2.5em]">
          <Link to={href} className="hover:text-emerald-200">
            {tour.title}
          </Link>
        </Heading>
        <div className="flex-1 border-t border-white/10 pt-4">
          <Prices tour={tour} />
        </div>
        <Link
          to={href}
          aria-label={`View tour details for ${tour.title}`}
          className="mt-3 flex items-center justify-between rounded-xl bg-emerald-300/10 px-4 py-3 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-300 hover:text-slate-950"
        >
          View tour details <ArrowUpRight size={18} />
        </Link>
      </div>
    </motion.article>
  );
}
