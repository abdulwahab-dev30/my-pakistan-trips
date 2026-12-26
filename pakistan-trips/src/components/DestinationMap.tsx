import { useState } from 'react';
import { ArrowUpRight, BusFront, Navigation2, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';
import { isFlight, type PublicTour } from '../hooks/usePublishedTours';
import { orderedRates } from './TourCard';
import TourImage from './TourImage';

// Reference points within each destination. These are not departure points or routes.
const destinations = [
  { name: 'Hunza', lat: 36.319, lon: 74.664, match: /hunza/i },
  { name: 'Skardu', lat: 35.29, lon: 75.644, match: /skardu/i },
  { name: 'Swat', lat: 34.8, lon: 72.572, match: /swat|malam.jabba/i },
  { name: 'Neelum', lat: 34.665, lon: 73.953, match: /neelum|kashmir-valley/i, below: true },
  { name: 'Naran', lat: 34.91, lon: 73.65, match: /naran|babusar/i },
  { name: 'Kumrat', lat: 35.55, lon: 72.19, match: /kumrat/i },
  { name: 'Astore', lat: 35.37, lon: 74.85, match: /astore/i, below: true },
];

// Web Mercator. The relief is a 974 × 764 crop of zoom-8 Terrarium elevation tiles.
function project(lat: number, lon: number) {
  const x = ((lon + 180) * 65536) / 360;
  const y = (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) * 32768;
  return { left: ((x - 45757) * 100) / 974 + '%', top: ((y - 25481) * 100) / 764 + '%' };
}

export default function DestinationMap({ tours }: { tours: PublicTour[] }) {
  const [selected, setSelected] = useState('Hunza');
  const points = destinations
    .map((place) => ({
      ...place,
      tours: tours.filter((tour) => place.match.test(tour.slug + ' ' + tour.title)),
    }))
    .filter((point) => point.tours.length);
  const current = points.find((point) => point.name === selected) || points[0];
  if (!current) return null;

  return (
    <section id="destinations" aria-labelledby="map-heading" className="bg-[#062623] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
              <span className="h-px w-9 bg-emerald-300" /> Destination map
            </p>
            <h2 id="map-heading" className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Explore the <em className="font-serif font-normal text-emerald-200">north</em>
            </h2>
          </div>
          <p className="text-sm text-emerald-50/80 sm:text-base">Select a destination to see trips that visit it.</p>
        </div>
        <div className="grid items-start gap-7 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
          <figure className="relative">
            <div
              className="relative isolate aspect-[974/764] overflow-hidden rounded-3xl border border-white/15 bg-[#0b3838]"
              role="group"
              aria-label="Tour destinations"
            >
              <img
                loading="lazy"
                src="/media/north-relief.webp"
                className="absolute inset-0 -z-10 size-full opacity-80"
                alt=""
                width="974"
                height="764"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_35%,#031c2199)]"
              />
              <div
                className="absolute left-4 top-4 flex flex-col items-center gap-1 text-xs font-bold text-white"
                aria-hidden="true"
              >
                N<Navigation2 size={18} fill="currentColor" />
              </div>
              {points.map((point) => (
                <button
                  type="button"
                  key={point.name}
                  aria-pressed={point.name === current.name}
                  onClick={() => setSelected(point.name)}
                  className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full outline-offset-4 focus-visible:z-10"
                  style={project(point.lat, point.lon)}
                >
                  <span className="grid size-5 place-items-center rounded-full border-[3px] border-white bg-[#06463c] shadow-lg transition group-hover:scale-110 group-aria-pressed:border-emerald-300 group-aria-pressed:bg-emerald-300 group-aria-pressed:shadow-[0_0_0_8px_#6ffbd442]">
                    <span className="size-2 rounded-full group-aria-pressed:bg-[#08372e]" />
                  </span>
                  <span
                    className={`absolute whitespace-nowrap rounded-lg bg-[#031d22]/90 px-2 py-1 text-xs font-semibold text-white group-aria-pressed:bg-emerald-200 group-aria-pressed:text-emerald-950 sm:px-3 sm:text-sm ${point.below ? 'top-[88%]' : 'bottom-[88%]'}`}
                  >
                    {point.name}
                  </span>
                </button>
              ))}
            </div>
            <figcaption className="mt-2 text-right text-[11px] text-emerald-100 sm:absolute sm:bottom-2 sm:right-3 sm:rounded sm:bg-black/55 sm:px-2 sm:py-1 sm:text-white">
              Relief ©{' '}
              <a href="https://www.mapzen.com/rights/" className="underline">
                Mapzen
              </a>{' '}
              ·{' '}
              <a className="underline" href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">
                USGS &amp; others
              </a>
            </figcaption>
          </figure>
          <div className="min-w-0 self-center" aria-live="polite">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-3xl font-semibold">{current.name}</h3>
              <span className="text-sm text-emerald-100">
                {current.tours.length} {current.tours.length === 1 ? 'tour' : 'tours'}
              </span>
            </div>
            <ul key={current.name} className="divide-y divide-white/20 border-y border-white/20">
              {current.tours.map((tour) => {
                const rate = orderedRates(tour)[0]?.[1];
                const Transport = isFlight(tour) ? Plane : BusFront;
                return (
                  <li key={tour.slug}>
                    <Link to={'/tours/' + tour.slug} className="group flex items-center gap-3 py-4 sm:gap-5 sm:py-5">
                      <TourImage
                        src={tour.images?.[0]?.src}
                        tag={tour.imageTag || tour.images?.[0]?.tag}
                        width={260}
                        alt=""
                        className="size-16 shrink-0 rounded-xl object-cover sm:size-20"
                      />
                      <div className="flex-1">
                        <p className="flex items-center gap-1.5 text-xs text-emerald-100/80">
                          <Transport size={14} />
                          {isFlight(tour) ? 'By air' : 'By road'}
                        </p>
                        <p className="my-1 font-semibold leading-tight group-hover:text-emerald-200 sm:text-lg">
                          {tour.title}
                        </p>
                        {rate != null && <p className="text-[13px] text-emerald-200">{rate}</p>}
                      </div>
                      <ArrowUpRight
                        size={20}
                        className="shrink-0 text-emerald-200 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
