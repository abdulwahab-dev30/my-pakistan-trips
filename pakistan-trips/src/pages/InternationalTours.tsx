import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Expand,
  CircleMinus,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Globe2,
  MapPin,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import PhotoViewer from '../components/PhotoViewer';
import Ridge from '../components/Ridge';
import TourImage from '../components/TourImage';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  getInternationalTourBySlug,
  getPublishedInternationalTours,
  type InternationalTour,
} from '../lib/internationalTourRepository';

const SITE = 'https://mypakistantrips.com';
const audienceNote =
  'Visa requirements, route accessibility, travel dates, accommodation, inclusions and final pricing should be confirmed individually before booking.';

export default function InternationalTours() {
  const { slug } = useParams();
  const [tours, setTours] = useState<InternationalTour[]>([]);
  const [selected, setTour] = useState<InternationalTour | null>(null);
  const [viewer, setViewer] = useState(false);
  const tour = slug && selected?.slug === slug ? selected : null;
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setViewer(false);
    setLoading(true);
    if (slug) {
      getInternationalTourBySlug(slug).then((value) => {
        if (active) {
          setTour(value);
          setLoading(false);
        }
      });
    } else {
      getPublishedInternationalTours().then((value) => {
        if (active) {
          setTours(value);
          setLoading(false);
        }
      });
    }
    return () => {
      active = false;
    };
  }, [slug]);
  const title =
    tour?.seo_title ||
    (tour
      ? tour.title + ' | Pakistan Tour Package for Foreign Visitors | My Pakistan Trips'
      : 'Pakistan Tour Packages for Foreign Visitors | My Pakistan Trips');
  const description =
    tour?.meta_description ||
    tour?.overview ||
    'Explore Pakistan tour packages for foreign visitors, including northern mountains, cultural heritage, scenic landscapes, and personalised trip planning.';
  const image = tour?.images?.[0]?.src || '';
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={SITE + (slug ? '/international-tours/' + slug : '/international-tours')} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {image && <meta property="og:image" content={image} />}
        <meta property="og:url" content={SITE + (slug ? '/international-tours/' + slug : '/international-tours')} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <div className="min-h-screen bg-slate-950 text-white">
        <Navbar />
        <main className="pt-24 lg:pt-28 pb-20">
          <section className="relative isolate overflow-hidden bg-[#062623]">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-9 px-5 py-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:px-12 lg:py-14">
              <div className="trip-intro-detail max-w-3xl">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-emerald-200">
                  <Globe2 className="h-4 w-4" /> International travel
                </span>
                <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">
                  {tour ? (
                    tour.title
                  ) : (
                    <>
                      Pakistan tours{' '}
                      <em className="block font-serif font-normal text-emerald-200">for foreign visitors</em>
                    </>
                  )}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {tour
                    ? tour.overview
                    : 'Trek through the Karakoram or explore the valleys of Hunza and Skardu. Tell us when you’re arriving and we’ll help you plan the route.'}
                </p>
                {tour && (
                  <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-300">
                    <span className="inline-flex items-center gap-2">
                      <Clock3 className="h-4 w-4 text-emerald-400" />
                      {tour.duration_days} days · {tour.duration_nights} nights
                    </span>
                    {tour.destination && (
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-emerald-400" />
                        {tour.destination}
                      </span>
                    )}
                  </div>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  {tour ? (
                    <a
                      href={tour.whatsapp_link || 'https://wa.me/923494886076'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-5 py-3.5 font-semibold text-emerald-950 transition hover:bg-emerald-200"
                    >
                      <MessageCircle className="h-4 w-4" /> Enquire about this package
                    </a>
                  ) : (
                    <a
                      href="#packages"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-5 py-3.5 font-semibold text-emerald-950 transition hover:bg-emerald-200"
                    >
                      Explore packages <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
              {tour && image ? (
                <button
                  type="button"
                  onClick={() => setViewer(true)}
                  aria-label="View tour photos"
                  className="group relative aspect-[1.4] w-full overflow-hidden rounded-3xl bg-slate-900 lg:aspect-[1.08]"
                >
                  <TourImage
                    src={image}
                    alt={tour.images[0].alt || tour.title}
                    loading="eager"
                    width={1200}
                    className="size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-black/65 px-4 py-2 text-sm">
                    <Expand size={16} /> {tour.images.length > 1 ? tour.images.length + ' photos' : 'View photo'}
                  </span>
                </button>
              ) : (
                <Ridge className="hidden w-full text-emerald-100/80 lg:block" />
              )}
              {viewer && tour && image && (
                <PhotoViewer photos={tour.images} initial={0} onDismiss={() => setViewer(false)} />
              )}
            </div>
          </section>
          {!tour && (
            <section className="mx-auto max-w-7xl px-5 sm:px-8 py-12 lg:px-12">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  {
                    icon: MapPin,
                    title: 'Culture & heritage',
                    detail: 'Discover historic places, cities and local traditions.',
                  },
                  {
                    icon: Plane,
                    title: 'Personal trip planning',
                    detail: 'Discuss arrival plans, dates and travel preferences.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Details confirmed upfront',
                    detail: 'Confirm routes, inclusions and final pricing before booking.',
                  },
                ].map((item) => (
                  <article key={item.title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                    <item.icon className="h-6 w-6 text-emerald-400" />
                    <h2 className="mt-4 font-bold">{item.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
          {loading ? (
            <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 text-center text-slate-400">
              Loading Pakistan packages for foreign visitors…
            </div>
          ) : tour ? (
            <>
              <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10 lg:px-12">
                <div className="grid grid-cols-1 gap-6 rounded-3xl border border-emerald-300/20 bg-[#0c1b25] p-5 sm:p-8 md:grid-cols-[1fr_1.3fr]">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                      {tour.label || 'Foreign visitor package'}
                    </span>
                    <h2 className="mt-3 text-2xl font-semibold tracking-tight">
                      From US$ {Number(tour.price_usd || 0).toLocaleString('en-US')}{' '}
                      <span className="text-sm font-medium text-slate-400">/ person</span>
                    </h2>
                    {tour.price_note && <p className="mt-2 text-sm text-slate-400">{tour.price_note}</p>}
                    <a
                      href={tour.whatsapp_link || 'https://wa.me/923494886076'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-300 px-5 py-3.5 font-semibold text-emerald-950"
                    >
                      <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
                    </a>
                  </div>
                  {tour.highlights?.length > 0 && (
                    <div>
                      <h3 className="text-xl font-semibold">Package highlights</h3>
                      <ul className="mt-3 space-y-2">
                        {tour.highlights.map((item, i) => (
                          <li key={i} className="flex gap-2 text-sm text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
              <section className="mx-auto max-w-7xl px-5 sm:px-8 py-8 lg:px-12">
                <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">The journey</p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                      Day by <em className="font-serif font-normal text-emerald-200">day</em>
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      The final route may change with flight times, road access, weather and guest preferences.
                    </p>
                  </div>
                  <ol className="trip-timeline relative space-y-3 border-l border-emerald-300/20 pl-4 sm:pl-7">
                    {(tour.itinerary || []).map((day, index) => (
                      <li
                        key={day.day || index}
                        className="grid gap-3 rounded-2xl border border-slate-800 bg-slate-900/50 p-4 sm:grid-cols-[75px_1fr]"
                      >
                        <span className="text-sm font-bold text-emerald-400">Day {day.day ?? index + 1}</span>
                        <div>
                          <h3 className="font-bold">{day.title || 'Details to be confirmed'}</h3>
                          {day.location && (
                            <p className="mt-1 text-xs font-semibold text-emerald-300">{day.location}</p>
                          )}
                          <p className="mt-1 text-sm leading-relaxed text-slate-300">{day.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
              <section className="mx-auto max-w-7xl px-5 sm:px-8 py-8 lg:px-12">
                <div className="grid gap-5 md:grid-cols-2">
                  {[
                    { title: "What's included", items: tour.included || [] },
                    { title: "What's excluded", items: tour.excluded || [] },
                  ].map((group) => (
                    <article key={group.title} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
                      <h2 className="text-xl font-bold">{group.title}</h2>
                      <ul className="mt-4 space-y-3">
                        {group.items.map((item, i) => (
                          <li key={i} className="flex gap-2 text-sm text-slate-300">
                            {group.items === tour.excluded ? (
                              <CircleMinus className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                            ) : (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            )}
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
                <p className="mt-6 rounded-xl border border-amber-300/20 bg-amber-300/5 p-4 text-sm leading-relaxed text-amber-100/80">
                  {audienceNote}
                </p>
                <Link
                  to="/international-tours"
                  className="mt-8 inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to all Pakistan packages for foreign visitors
                </Link>
              </section>
            </>
          ) : (
            <section id="packages" className="scroll-mt-28 mx-auto max-w-7xl px-5 sm:px-8 py-12 lg:px-12">
              <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">Choose your trip</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Tour <em className="font-serif font-normal text-emerald-200">packages</em>
                </h2>
                <p className="mt-3 text-slate-400">Contact our team to customise your dates and itinerary.</p>
              </div>
              {tours.length ? (
                <div className={tours.length === 1 ? 'grid grid-cols-1' : 'grid gap-8 md:grid-cols-2 lg:grid-cols-3'}>
                  {tours.map((t) => (
                    <article
                      key={t.id || t.slug}
                      className={
                        'flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-[#0d1929] ' +
                        (tours.length === 1 ? 'md:flex-row' : '')
                      }
                    >
                      <div
                        className={'relative h-56 bg-slate-800 ' + (tours.length === 1 ? 'md:h-auto md:w-[48%]' : '')}
                      >
                        {t.images?.[0]?.src && (
                          <TourImage
                            width={1050}
                            src={t.images[0].src}
                            alt={t.images[0].alt || t.title}
                            className="absolute inset-0 size-full object-cover"
                          />
                        )}
                        <span className="absolute left-4 top-4 rounded-full border border-emerald-300/30 bg-slate-950/85 px-3 py-1.5 text-xs font-bold text-emerald-300">
                          {t.label || 'Foreign visitor package'}
                        </span>
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col p-6 sm:p-8">
                        <p className="text-xs text-emerald-400">
                          {t.duration_days} days · {t.duration_nights} nights {t.destination && ' · ' + t.destination}
                        </p>
                        <h3 className="mt-3 text-2xl font-semibold tracking-tight">{t.title}</h3>
                        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{t.overview}</p>
                        <p className="mt-4 text-lg font-bold text-emerald-400">
                          From US$ {Number(t.price_usd || 0).toLocaleString('en-US')}
                        </p>
                        <Link
                          to={'/international-tours/' + t.slug}
                          className="mt-5 inline-flex items-center justify-between rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-emerald-200"
                        >
                          View package details <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
                  <Sparkles className="mx-auto h-8 w-8 text-emerald-400" />
                  <h3 className="mt-4 text-xl font-bold">Pakistan experiences are being prepared</h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Contact our team to plan your visit to Pakistan, including destinations, travel dates, and
                    preferences.
                  </p>
                  <a
                    href="https://wa.me/923494886076"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-300 px-5 py-3.5 font-semibold text-emerald-950"
                  >
                    <MessageCircle className="h-4 w-4" /> Contact us
                  </a>
                </div>
              )}
            </section>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
}
