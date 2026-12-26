import {
  CalendarDays,
  Clock3,
  Plane,
  BusFront,
  ChevronRight,
  ChevronDown,
  Expand,
  MessageCircle,
  Check,
  X,
  MapPin,
  BedDouble,
  Flag,
} from 'lucide-react';
import { isFlight } from '../hooks/usePublishedTours';
import TourCard, { orderedRates, tierName } from '../components/TourCard';
import PhotoViewer from '../components/PhotoViewer';
import TourImage from '../components/TourImage';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { tours, companyPolicies } from '../data/tours.js';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getRandomGalleryImage } from '../lib/cloudinaryGallery';
import { trackWhatsAppLead } from '../lib/whatsappLeads';
const SITE = 'https://mypakistantrips.com';
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'lvv2vfug';
const PLACEHOLDER = 'https://placehold.co/800x600/0f172a/94a3b8?text=Image+Coming+Soon';
export default function TourPage(props) {
  return <TourDetails key={props.tour.slug} {...props} />;
}
function TourDetails({ tour, allTours = tours }) {
  const [viewer, setViewer] = useState(false);
  const [openDays, setOpenDays] = useState([0]);
  const allDaysOpen = openDays.length === tour.itinerary?.length;
  const prices = orderedRates(tour);
  const air = isFlight(tour);
  const Transport = air ? Plane : BusFront;
  const [cloudImages, setCloudImages] = useState([]);
  const [galleryOgImage, setGalleryOgImage] = useState('');
  useEffect(() => {
    let active = true;
    getRandomGalleryImage(1200).then((url) => {
      if (active && url) setGalleryOgImage(url);
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    let cancelled = false;
    const images = Array.isArray(tour.images) ? tour.images : [];
    Promise.all(
      images.map(async (image) => {
        if (image?.src && !image.src.includes('unsplash.com') && !(image.tag && image.src.includes('placehold.co')))
          return [{ ...image, src: image.src }];
        const imageTag = image?.src?.includes('unsplash.com') ? 'gallery' : image?.tag;
        if (!imageTag) return [];
        if (imageTag === 'gallery') {
          const randomUrl = await getRandomGalleryImage(1200);
          return randomUrl ? [{ src: randomUrl, alt: image.alt || tour.title, tag: imageTag }] : [];
        }
        try {
          const response = await fetch(
            `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/list/${imageTag}.json`,
          );
          if (!response.ok) return [];
          const json = await response.json();
          const resources = (json.resources || []).filter((item) => item.public_id && item.format);
          const selected =
            imageTag === 'gallery' && resources.length
              ? [resources[Math.floor(Math.random() * resources.length)]]
              : resources;
          return selected.map((item) => ({
            src: `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/f_auto,q_auto,w_1200/v${item.version || ''}/${item.public_id}.${item.format || 'jpg'}`,
            alt: image.alt || tour.title,
            tag: imageTag,
          }));
        } catch {
          return [];
        }
      }),
    ).then((groups) => {
      if (!cancelled) setCloudImages(groups.flat());
    });
    return () => {
      cancelled = true;
    };
  }, [tour.slug, tour.images]);
  const displayImages = cloudImages.length
    ? cloudImages
    : (tour.images || []).length
      ? (tour.images || []).map((x) => ({
          ...x,
          src: x.src && !x.src.includes('unsplash.com') ? x.src : PLACEHOLDER,
        }))
      : [{ src: PLACEHOLDER, alt: `${tour.title} — image coming soon` }];
  const others = allTours.filter((x) => x.slug !== tour.slug).slice(0, 3),
    canonical = `${SITE}/tours/${tour.slug}`,
    description = tour.metaDescription,
    image = tour.images?.find(
      (x) => x.src && !x.src.includes('placehold.co') && !x.src.includes('unsplash.com'),
    )?.src,
    ogImage = image || galleryOgImage;
  const trip = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.title,
    description,
    itinerary: {
      '@type': 'ItemList',
      itemListElement: (tour.itinerary || []).map((d, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: d.title || d.day,
        description: d.description,
      })),
    },
    ...(typeof tour.price === 'number' && tour.price > 0
      ? { offers: { '@type': 'Offer', price: tour.price, priceCurrency: 'PKR' } }
      : {}),
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Tours', item: SITE + '/tours' },
      { '@type': 'ListItem', position: 3, name: tour.title, item: canonical },
    ],
  };
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-950 text-white pt-24 lg:pt-28 pb-20">
        <Helmet>
          <title>{tour.seoTitle}</title>
          <meta name="description" content={description} />
          <link rel="canonical" href={canonical} />
          <meta property="og:title" content={tour.seoTitle} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={ogImage} />
          <meta property="og:url" content={canonical} />
          <meta property="og:type" content="article" />
          <meta property="og:site_name" content="My Pakistan Trips" />
          <meta property="og:locale" content="en_PK" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={tour.seoTitle} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={ogImage} />
          <script type="application/ld+json">{JSON.stringify(trip)}</script>
          <script type="application/ld+json">{JSON.stringify(crumbs)}</script>
        </Helmet>
        <article>
          <header className="relative bg-[#062623]">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-5 px-5 pb-8 pt-5 sm:px-8 md:grid-cols-2 md:gap-10 md:py-10 lg:px-12 lg:py-14">
              <div className="contents min-w-0 md:block">
                <nav
                  aria-label="Breadcrumb"
                  className="flex min-w-0 items-center gap-2 text-sm text-emerald-100 md:mb-12"
                >
                  <Link className="hover:underline" to="/">
                    Home
                  </Link>
                  <ChevronRight size={14} />
                  <Link className="hover:underline" to="/tours">
                    Tours
                  </Link>
                  <ChevronRight className="shrink-0" size={14} />
                  <span aria-current="page" className="min-w-0 truncate text-white/70">
                    {tour.title}
                  </span>
                </nav>
                <div className="trip-intro-detail order-3">
                  <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-emerald-200">
                    <span className="flex items-center gap-2">
                      <Transport size={17} />
                      {air ? 'By air' : 'By road'}
                    </span>
                    {tour.duration && (
                      <span className="flex items-center gap-2">
                        <Clock3 size={17} />
                        {tour.duration}
                      </span>
                    )}
                  </div>
                  <h1 className="text-balance text-4xl font-semibold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                    {tour.h1 || tour.title}
                  </h1>
                  <dl className="mt-6 space-y-3 text-sm leading-relaxed text-emerald-50 sm:text-base">
                    {tour.startCity && (
                      <div className="flex items-start gap-3">
                        <dt className="mt-1 shrink-0 text-emerald-300">
                          <Flag size={18} />
                          <span className="sr-only">Starting point</span>
                        </dt>
                        <dd>{tour.startCity}</dd>
                      </div>
                    )}
                    {tour.departure && (
                      <div className="flex items-start gap-3">
                        <dt className="mt-1 shrink-0 text-emerald-300">
                          <CalendarDays size={18} />
                          <span className="sr-only">Departure</span>
                        </dt>
                        <dd>{tour.departure}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>
              <button
                type="button"
                className="group relative order-2 aspect-[1.68] w-full overflow-hidden rounded-3xl bg-slate-800 md:aspect-[1.18] lg:aspect-[1.38]"
                onClick={() => setViewer(true)}
                aria-label="View tour photos"
              >
                <TourImage
                  loading="eager"
                  width={1280}
                  tag={displayImages[0].tag || tour.imageTag}
                  src={displayImages[0].src}
                  alt={tour.title}
                  className="size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-black/65 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm">
                  <Expand size={16} />
                  {displayImages.length > 1 ? displayImages.length + ' photos' : 'View photo'}
                </span>
              </button>
              {viewer && <PhotoViewer photos={displayImages} initial={0} onDismiss={() => setViewer(false)} />}
            </div>
          </header>
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-start gap-x-14 gap-y-9 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(340px,35%)] lg:py-14">
              <aside
                aria-label="Package prices"
                className="min-w-0 rounded-3xl border border-emerald-300/20 bg-[#0c1b25] p-5 sm:p-7 lg:[@media(min-height:800px)]:sticky lg:top-32 lg:col-start-2 lg:row-start-1"
              >
                <h2 className="text-2xl font-semibold tracking-tight">Package prices</h2>
                {prices.length > 0 ? (
                  <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
                    {prices.map(([tier, price], index) => (
                      <div key={tier} className="py-3">
                        <dt className="text-sm text-slate-300">{tierName(tier)}</dt>
                        <dd
                          className={
                            index === 0
                              ? 'mt-1 break-words text-xl font-semibold leading-snug text-emerald-300'
                              : 'mt-1 break-words font-medium leading-snug'
                          }
                        >
                          {price}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : typeof tour.price === 'number' ? (
                  <div className="mt-4">
                    <p className="text-xl font-semibold text-emerald-300">
                      From PKR {tour.price.toLocaleString('en-PK')}
                    </p>
                    <p className="text-sm text-slate-300">{tour.priceNote}</p>
                  </div>
                ) : (
                  <p className="mt-3 text-slate-300">Ask our team for a quote.</p>
                )}
                <a
                  href={tour.whatsappLink}
                  onClick={() => {
                    const message = `Assalam-o-Alaikum! I am interested in the ${tour.title} tour package. Please share availability, details and final pricing.`;
                    void trackWhatsAppLead({
                      source: 'tour_detail_whatsapp',
                      tourTitle: tour.title,
                      tourSlug: tour.slug,
                      message,
                    });
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-300 px-3 py-3.5 font-semibold text-emerald-950 transition-colors hover:bg-emerald-200"
                >
                  <MessageCircle size={20} /> Book on WhatsApp
                </a>
                <p className="mt-4 text-[13px] leading-relaxed text-slate-300">
                  Prices are before discounts. Confirm availability and your final price with our team before payment.
                </p>
              </aside>
              <div className="min-w-0 lg:col-start-1 lg:row-start-1">
                {tour.overview && (
                  <section className="pb-8">
                    <h2 className="mb-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                      Trip <em className="font-serif font-normal text-emerald-200">overview</em>
                    </h2>
                    <p className="whitespace-pre-line leading-relaxed text-slate-300 sm:text-lg">{tour.overview}</p>
                    {tour.bestTime && !/^\s*TODO/i.test(tour.bestTime) && (
                      <p className="mt-5 leading-relaxed text-slate-300">
                        <span className="font-semibold text-white">When to go</span> · {tour.bestTime}
                      </p>
                    )}
                  </section>
                )}
                {tour.mainAttractions?.length > 0 && (
                  <section className="pb-8">
                    <h2 className="mb-4 text-xl font-semibold">Main attractions</h2>
                    <ul className="flex flex-wrap gap-2">
                      {tour.mainAttractions.map((place, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200"
                        >
                          <MapPin className="shrink-0 text-emerald-300" size={14} />
                          {place}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {tour.itinerary?.length > 0 && (
                  <section className="border-t border-slate-800 py-8">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                        Day by <em className="font-serif font-normal text-emerald-200">day</em>
                      </h2>
                      <button
                        type="button"
                        className="min-h-11 px-2 text-sm font-medium text-emerald-200 hover:underline"
                        aria-controls="trip-days"
                        onClick={() => setOpenDays(allDaysOpen ? [] : tour.itinerary.map((_, i) => i))}
                      >
                        {allDaysOpen ? 'Collapse all' : 'Expand all'}
                      </button>
                    </div>
                    <ol
                      id="trip-days"
                      className="trip-timeline relative ml-1 border-l border-emerald-300/20 pl-5 sm:pl-7"
                    >
                      {tour.itinerary.map((day, i) => (
                        <li key={i} className="relative border-b border-slate-800 last:border-0">
                          <span className="absolute -left-[26.5px] top-6 size-3 rounded-full border-2 border-emerald-300 bg-slate-950 sm:-left-[34.5px]" />
                          <details className="group" open={openDays.includes(i)}>
                            <summary
                              onClick={(e) => {
                                e.preventDefault();
                                setOpenDays((current) =>
                                  current.includes(i) ? current.filter((item) => item !== i) : [...current, i],
                                );
                              }}
                              className="flex cursor-pointer list-none items-center justify-between gap-2 py-4 [&::-webkit-details-marker]:hidden"
                            >
                              <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                                <span className="shrink-0 font-semibold text-emerald-300">
                                  {day.day || 'Day ' + (i + 1)}
                                </span>
                                {day.title !== day.day && <span className="font-medium sm:text-lg">{day.title}</span>}
                              </span>
                              <ChevronDown
                                size={18}
                                className="shrink-0 transition-transform group-open:rotate-180"
                              />
                            </summary>
                            <p className="whitespace-pre-line pb-5 leading-7 text-slate-300">{day.description}</p>
                          </details>
                        </li>
                      ))}
                    </ol>
                  </section>
                )}
                <section className="grid gap-7 border-t border-slate-800 py-8 sm:grid-cols-2">
                  {[
                    ['Included', tour.included, Check, 'text-emerald-300'],
                    ['Excluded', tour.excluded, X, 'text-amber-200'],
                  ].map(([title, items, Icon, color]) => (
                    <div key={title}>
                      <h2 className="mb-4 text-2xl font-semibold">{title}</h2>
                      {items?.length ? (
                        <ul className="space-y-3 text-slate-300">
                          {items.map((x, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <Icon className={'mt-1 shrink-0 ' + color} size={17} />
                              <span>{x}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-slate-300">Please confirm with our team.</p>
                      )}
                    </div>
                  ))}
                </section>
                <section className="border-t border-slate-800 py-8">
                  <h2 className="mb-4 text-2xl font-semibold tracking-tight sm:text-3xl">Where you’ll stay</h2>
                  {tour.hotelNames?.length ? (
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {tour.hotelNames.map((hotel, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-300">
                          <BedDouble className="mt-1 shrink-0 text-emerald-300" size={18} />
                          {hotel}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-300">Confirm accommodation options before booking.</p>
                  )}
                </section>
                {/* Only render policy cards when the tour has at least one non-empty item. */}
                {(() => {
                  const children = Object.entries(
                    tour.childrenPolicy !== undefined
                      ? tour.childrenPolicy
                      : tour.children_policy !== undefined
                        ? tour.children_policy
                        : companyPolicies.children_policy || {},
                  ).filter(([, v]) => String(v ?? '').trim());
                  const discounts = Object.entries(
                    tour.discountPolicy !== undefined
                      ? tour.discountPolicy
                      : tour.discount_policy !== undefined
                        ? tour.discount_policy
                        : companyPolicies.discount_policy || {},
                  ).filter(([, v]) => String(v ?? '').trim());
                  const pickups = Object.entries(
                    tour.pickupPoints !== undefined
                      ? tour.pickupPoints
                      : tour.pickup_points !== undefined
                        ? tour.pickup_points
                        : companyPolicies.pickup_points || {},
                  ).filter(([, v]) => String(v ?? '').trim());
                  const directFlights = Array.isArray(tour.directFlights)
                    ? tour.directFlights
                    : Array.isArray(tour.direct_flights)
                      ? tour.direct_flights
                      : [];
                  const isAirTour =
                    String(tour.tourType || tour.tour_type || '')
                      .toLowerCase()
                      .replace(/[_\s-]/g, '') === 'byair';
                  const visibleFlights = directFlights.filter((f) => String(f ?? '').trim());
                  return children.length ||
                    discounts.length ||
                    pickups.length ||
                    (isAirTour && visibleFlights.length) ? (
                    <section className="border-t border-slate-800 py-8">
                      <h2 className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">
                        Travel Policies & Pickup Locations
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {children.length > 0 && (
                          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                            <h3 className="font-bold mb-3">Children Policy</h3>
                            <ul className="space-y-2 text-sm text-slate-300">
                              {children.map(([k, v]) => (
                                <li key={k}>
                                  {!k.startsWith('custom_') && (
                                    <strong className="capitalize">{k.replace(/_/g, ' ')}: </strong>
                                  )}
                                  {v}
                                </li>
                              ))}
                            </ul>
                          </article>
                        )}
                        {discounts.length > 0 && (
                          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                            <h3 className="font-bold mb-3">Discounts & Privileges</h3>
                            <ul className="space-y-2 text-sm text-slate-300">
                              {discounts.map(([k, v]) => (
                                <li key={k}>
                                  {!k.startsWith('custom_') && (
                                    <strong className="capitalize">{k.replace(/_/g, ' ')}: </strong>
                                  )}
                                  {v}
                                </li>
                              ))}
                            </ul>
                          </article>
                        )}
                        {pickups.length > 0 && (
                          <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 md:col-span-2">
                            <h3 className="font-bold mb-3">Pickup Locations</h3>
                            <ul className="space-y-2 text-sm text-slate-300">
                              {pickups.map(([k, v]) => (
                                <li key={k}>
                                  {!k.startsWith('custom_') && (
                                    <strong className="capitalize text-emerald-400">{k.replace(/_/g, ' ')}: </strong>
                                  )}
                                  {v}
                                </li>
                              ))}
                            </ul>
                          </article>
                        )}
                        {isAirTour && visibleFlights.length > 0 && (
                          <article className="rounded-2xl border border-emerald-900/70 bg-slate-900/60 p-5 md:col-span-2">
                            <h3 className="font-bold mb-3 text-emerald-300">Direct Flights</h3>
                            <ul className="space-y-2 text-sm text-slate-300">
                              {visibleFlights.map((flight, index) => (
                                <li key={index}>{flight}</li>
                              ))}
                            </ul>
                          </article>
                        )}
                      </div>
                    </section>
                  ) : null;
                })()}
                {tour.faqs?.length > 0 && (
                  <section className="border-t border-slate-800 pt-8">
                    <h2 className="mb-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                      Frequently asked questions
                    </h2>
                    <div className="divide-y divide-slate-800">
                      {tour.faqs.map((f, i) => (
                        <details key={i} className="group">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-5 font-medium hover:text-emerald-200 [&::-webkit-details-marker]:hidden">
                            {f.question}
                            <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" />
                          </summary>
                          <p className="whitespace-pre-line pb-6 leading-7 text-slate-300">{f.answer}</p>
                        </details>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </div>
            {others.length > 0 && (
              <section className="border-t border-slate-800 pt-12">
                <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
                  More <em className="font-serif font-normal text-emerald-200">trips</em>
                </h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {others.map((x, i) => (
                    <TourCard key={x.slug} tour={x} index={i} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
