import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Ridge from './Ridge';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ahmed Khan',
    trip: 'Skardu & Hunza Autumn Special',
    rating: 5,
    comment:
      'An absolute masterpiece of a journey! The hotels, transport, and overall management by My Pakistan Trips were top-notch.',
  },
  {
    id: 2,
    name: 'Ayesha Malik',
    trip: '5 Days Trip to Hunza Valley',
    rating: 5,
    comment:
      'Safety and comfort were up to the mark. Our tour captain was extremely cooperative and informative throughout the trip.',
  },
  {
    id: 3,
    name: 'Usman Ali',
    trip: '3 Days Trip to Naran & Shogran',
    rating: 5,
    comment:
      'Lake Saif-ul-Malook and Babusar Top views were breathtaking. Highly recommend their services to everyone!',
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = TESTIMONIALS[index];
  const move = (step: number) => setIndex((i) => (i + step + TESTIMONIALS.length) % TESTIMONIALS.length);
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      aria-roledescription="carousel"
      className="bg-[#062623] text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1.55fr] md:gap-14 lg:px-12 lg:py-24">
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
            <span className="h-px w-9 bg-emerald-300" /> Traveller reviews
          </p>
          <h2 id="reviews-title" className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            In their <em className="font-serif font-normal text-emerald-200">words</em>
          </h2>
          <Ridge className="mt-10 hidden w-full max-w-sm text-emerald-200/70 md:block" />
        </div>
        <div className="min-w-0">
          <div aria-live="polite" aria-atomic="true">
            <figure key={review.id} className="review-item">
              <div className="flex gap-1 text-amber-300" role="img" aria-label={review.rating + ' out of 5 stars'}>
                {Array.from({ length: review.rating }, (_, i) => (
                  <Star key={i} size={17} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-5 text-pretty font-serif text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-[2.65rem]">
                “{review.comment}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 md:pr-28">
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-emerald-100 font-semibold text-emerald-950"
                  aria-hidden="true"
                >
                  {review.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </span>
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-emerald-100/85">{review.trip}</p>
                </div>
              </figcaption>
            </figure>
          </div>
          <div className="mt-6 flex gap-2 md:-mt-11 md:justify-end">
            <button type="button" aria-label="Previous review" className="photo-control" onClick={() => move(-1)}>
              <ChevronLeft size={19} />
            </button>
            <button type="button" aria-label="Next review" className="photo-control" onClick={() => move(1)}>
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Testimonials;
