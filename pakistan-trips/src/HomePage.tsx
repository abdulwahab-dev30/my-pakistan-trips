import DestinationMap from './components/DestinationMap';
import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyTravelWithUs from './components/WhyTravelWithUs';
import FounderNote from './components/FounderNote';
import Tours from './components/Tours';
import InternationalToursSection from './components/InternationalToursSection';
import Gallery from './components/Gallery';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingOfferPopup from './components/BookingOfferPopup';
import { getRandomGalleryImage } from './lib/cloudinaryGallery';

import { useLocation } from 'react-router-dom';
import { usePublishedTours } from './hooks/usePublishedTours';

const description =
  "Discover Pakistan's most breathtaking destinations with My Pakistan Trips. Explore tour packages through Hunza, Skardu, Naran, Kumrat and more.";
const schema = {
  '@context': 'https://schema.org',
  '@type': 'TravelAgency',
  name: 'My Pakistan Trips',
  url: 'https://mypakistantrips.com/',
  telephone: ['+92-349-4886076', '+92-349-4369937'],
  email: 'info@mypakistantrips.com',
  description,
  areaServed: { '@type': 'Country', name: 'Pakistan' },
};

export default function HomePage() {
  const [ogImage, setOgImage] = useState('');
  const tours = usePublishedTours();
  const { hash, key } = useLocation();

  useEffect(() => {
    let active = true;
    getRandomGalleryImage(1200).then((url) => {
      if (active && url) setOgImage(url);
    });
    return () => {
      active = false;
    };
  }, []);

  // React Router links can arrive from other pages before the tour grid mounts.
  useEffect(() => {
    if (!hash) return;
    if (tours === null) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash, key, tours]);

  return (
    <MotionConfig reducedMotion="user">
      <Helmet>
        <title>Pakistan Tour Packages &amp; Northern Areas Trips | My Pakistan Trips</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://mypakistantrips.com/" />
        <meta property="og:title" content="Pakistan Tour Packages &amp; Northern Areas Trips | My Pakistan Trips" />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content="https://mypakistantrips.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="My Pakistan Trips" />
        <meta property="og:locale" content="en_PK" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pakistan Tour Packages &amp; Northern Areas Trips | My Pakistan Trips" />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <div className="min-h-screen bg-slate-950 text-white selection:bg-emerald-500 selection:text-slate-950">
        <Navbar />
        <main className="trip-home pt-24 lg:pt-28">
          <Hero tours={tours ?? []} />
          <Tours tours={tours} />
          <DestinationMap tours={tours ?? []} />
          <InternationalToursSection />
          <WhyTravelWithUs />
          <FounderNote />
          <Gallery />
          <About />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <BookingOfferPopup />
      </div>
    </MotionConfig>
  );
}
