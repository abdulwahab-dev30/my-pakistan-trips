import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight, ArrowUp } from 'lucide-react';
import tripData from '../data/trips-data.json';
import newLogo from '../assets/logosss (1).png';
import Ridge from './Ridge';

const links = [
  ['Tour packages', '/tours'],
  ['For foreign visitors', '/international-tours'],
  ['Destination map', '/#destinations'],
  ['Gallery', '/#gallery'],
  ['About us', '/#about'],
  ['Reviews', '/#reviews'],
  ['FAQs', '/#faq'],
];

export function Footer() {
  return (
    <footer id="footer" className="border-t border-slate-200 bg-[#fafbf8] text-slate-700">
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-20 sm:px-8 sm:pt-16 lg:px-12 lg:pb-10">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-emerald-950/15 pb-9">
          <h2 className="text-balance text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Where to <em className="font-serif font-normal text-emerald-800">next?</em>
          </h2>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-5 rounded-full bg-emerald-700 px-6 py-3.5 font-semibold text-white hover:bg-emerald-900"
          >
            Contact our team <ArrowUpRight size={19} />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-9 py-10 text-sm sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-16">
          <div className="sm:col-span-2 lg:col-auto">
            <Link
              to="/"
              aria-label="My Pakistan Trips home"
              onClick={() => window.scrollTo(0, 0)}
              className="inline-flex"
            >
              <img src={newLogo} alt="" width="99" height="56" className="h-14 w-auto" />
            </Link>
            <p className="mt-4 font-medium text-slate-900">{tripData.company}</p>
            <p className="mt-2 flex items-center gap-2 text-emerald-800">
              <ShieldCheck size={17} /> License No. {tripData.license_number}
            </p>
            <Ridge className="mt-3 w-full max-w-[16rem] text-emerald-800" />
          </div>
          <nav aria-label="Explore">
            <h3 className="mb-3 text-base font-semibold text-slate-950">Explore</h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1 sm:grid-cols-1">
              {links.map(([title, url]) => (
                <li key={url}>
                  <Link to={url} className="inline-block py-1 hover:text-emerald-800 hover:underline">
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0">
            <h3 className="mb-4 text-base font-semibold text-slate-950">Get in touch</h3>
            <address className="space-y-4 not-italic leading-relaxed">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 shrink-0 text-emerald-700" size={17} />
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {tripData.contact_numbers.map((number) => (
                    <a
                      key={number}
                      href={'tel:' + number.replace(/\D/g, '').replace(/^0/, '+92')}
                      className="hover:underline"
                    >
                      {number}
                    </a>
                  ))}
                </div>
              </div>
              <a className="flex items-center gap-3 hover:underline" href={'mailto:' + tripData.email}>
                <Mail className="shrink-0 text-emerald-700" size={17} />
                {tripData.email}
              </a>
              <p className="flex items-start gap-3">
                <MapPin className="mt-1 shrink-0 text-emerald-700" size={17} />
                {tripData.address}
              </p>
            </address>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-emerald-950/15 pt-6 text-xs">
          <div className="mr-auto">
            <p>
              © {new Date().getFullYear()} {tripData.company}. All rights reserved.
            </p>
            <a
              className="mt-2 inline-block text-slate-600 hover:underline"
              href="https://www.pexels.com/video/pakistan-hunza-valley-19150364/"
              target="_blank"
              rel="noreferrer"
            >
              Hunza footage by Asif Khan
            </a>
          </div>
          <Link to="/terms-and-conditions" className="hover:underline">
            Terms &amp; Conditions
          </Link>
          <Link to="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
          <button
            type="button"
            onClick={() => window.scrollTo(0, 0)}
            aria-label="Back to top"
            className="grid size-11 place-items-center rounded-full border border-emerald-800/35 text-emerald-800 hover:bg-emerald-100"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
