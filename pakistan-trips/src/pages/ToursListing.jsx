import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { BusFront, Plane } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TourCard from '../components/TourCard';
import { priceNotice } from '../components/Tours';
import { usePublishedTours, isFlight } from '../hooks/usePublishedTours';
import { getRandomGalleryImage } from '../lib/cloudinaryGallery';

const SITE = 'https://mypakistantrips.com';
const title = 'Pakistan Tour Packages | My Pakistan Trips';
const description =
  "Explore tour packages across Pakistan's northern areas, including Naran, Hunza, Skardu, Kumrat, Neelum Valley, Astore and Swat.";
const modes = [
  { value: '', label: 'All tours' },
  { value: 'road', label: 'By road', icon: BusFront },
  { value: 'air', label: 'By air', icon: Plane },
];

export default function ToursListing() {
  const tours = usePublishedTours();
  const [search, setSearch] = useSearchParams();
  const mode = modes.find((item) => item.value === search.get('travel'))?.value || '';
  const visible = tours?.filter((tour) => !mode || isFlight(tour) === (mode === 'air'));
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

  function selectMode(value) {
    const params = new URLSearchParams(search);
    if (value) params.set('travel', value);
    else params.delete('travel');
    setSearch(params);
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-950 pb-20 pt-32 text-white lg:pt-40">
        <Helmet>
          <title>{title}</title>
          <meta name="description" content={description} />
          <link rel="canonical" href={SITE + '/tours'} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={galleryOgImage} />
          <meta property="og:url" content={SITE + '/tours'} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="My Pakistan Trips" />
          <meta property="og:locale" content="en_PK" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={galleryOgImage} />
        </Helmet>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-400">
            <ol className="flex gap-2">
              <li>
                <Link to="/" className="hover:text-emerald-200">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">Tours</li>
            </ol>
          </nav>
          <header className="mb-8 max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Pakistan <em className="font-serif font-normal text-emerald-200">Tour Packages</em>
            </h1>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-300 sm:text-lg">{description}</p>
          </header>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div aria-label="Travel mode" role="group" className="flex flex-wrap gap-1.5 sm:gap-2">
              {modes.map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={value === mode}
                  onClick={() => selectMode(value)}
                  className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/20 px-3 text-[13px] font-medium transition-colors hover:border-emerald-300 aria-pressed:bg-emerald-300 aria-pressed:text-slate-950 sm:px-5 sm:text-sm"
                >
                  {Icon && <Icon size={15} />} {label}
                </button>
              ))}
            </div>
            <p className="text-sm text-slate-400">{priceNotice}</p>
          </div>
          {tours === null ? (
            <p role="status">Loading tour packages…</p>
          ) : visible.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((tour, index) => (
                <TourCard key={tour.slug} tour={tour} index={index} heading="h2" />
              ))}
            </div>
          ) : (
            <p role="status" className="py-10 text-slate-300">
              No packages are currently available here.{' '}
              {mode && (
                <button onClick={() => selectMode('')} className="text-emerald-300 underline">
                  See all tours
                </button>
              )}
            </p>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
