import { useEffect, useState } from 'react';
import { getPublishedTours } from '../lib/tourRepository';

export type PublicTour = {
  slug: string;
  title: string;
  duration: string;
  imageTag?: string;
  images?: { src?: string; alt?: string; tag?: string }[];
  pricingOptions?: Record<string, string | number>;
  pricing_options?: Record<string, string | number>;
  price?: number;
  priceNote?: string;
  tourType?: string;
  tour_type?: string;
  mainAttractions?: string[];
};

export function isFlight(tour: PublicTour) {
  return (tour.tourType || tour.tour_type || '').toLowerCase().replace(/[^a-z]/g, '') === 'byair';
}

// The hero and the cards share one snapshot of the published packages.
export function usePublishedTours() {
  const [tours, setTours] = useState<PublicTour[] | null>(null);
  useEffect(() => {
    let active = true;
    getPublishedTours()
      .then((data: PublicTour[]) => {
        if (active) setTours(data);
      })
      .catch(() => {
        if (active) setTours([]);
      });
    return () => {
      active = false;
    };
  }, []);
  return tours;
}
