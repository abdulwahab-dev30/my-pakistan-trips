import { ArrowRight, Plane } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DiscountBanner() {
  return (
    <aside aria-label="Flight tours" className="bg-[#063e38] text-white">
      <Link
        to="/tours?travel=air"
        className="group flex h-8 items-center justify-center gap-2 px-2 text-xs font-medium tracking-wide sm:gap-3 sm:text-[13px]"
      >
        <Plane size={15} className="text-emerald-200" aria-hidden="true" />
        Discover Skardu &amp; Hunza by air
        <span className="hidden border-l border-white/30 pl-3 text-emerald-100 sm:inline">
          Explore flight packages
        </span>
        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </aside>
  );
}
