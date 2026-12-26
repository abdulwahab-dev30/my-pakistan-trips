import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronRight, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import WhatsAppButton from './WhatsAppButton';
import DiscountBanner from './DiscountBanner';
import newLogo from '../assets/logosss (1).png';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Tours', href: '/tours' },
  { name: 'For Foreign Visitors', href: '/international-tours' },
  { name: 'Map', href: '/#destinations' },
  { name: 'Gallery', href: '/#gallery' },
  { name: 'About', href: '/#about' },
  { name: 'FAQs', href: '/#faq' },
];

export function Navbar() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="fixed inset-x-0 top-0 z-[60] bg-[#fafbf8] text-slate-900 shadow-sm"
      onClick={(event) => {
        const link = (event.target as Element).closest('a');
        if (link) {
          setOpen(false);
          if (link.pathname === pathname && !link.hash && link.origin === window.location.origin)
            window.scrollTo(0, 0);
        }
      }}
    >
      <DiscountBanner />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1.5 px-4 min-[370px]:gap-3 sm:px-8 lg:h-20 lg:px-12">
        <Link to="/" className="mr-auto shrink-0 lg:mr-0" aria-label="My Pakistan Trips home">
          <img height={56} width={99} src={newLogo} alt="" className="h-11 w-auto lg:h-14" />
        </Link>
        <button
          type="button"
          ref={toggle}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="site-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="order-last -mr-2 grid size-11 place-items-center text-[#07584c] lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="site-navigation"
          aria-label="Main"
          className={`
          ${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-6rem)] flex-col
          overflow-auto border-t border-slate-200 bg-[#fafbf8] px-5 pb-4 shadow-xl
          lg:static lg:flex lg:flex-row lg:items-center lg:gap-5 lg:border-none lg:p-0 lg:shadow-none xl:gap-8
        `}
        >
          {navLinks.map(({ name, href }) => {
            const current = pathname + hash === href || (href !== '/' && pathname.startsWith(href + '/'));
            return (
              <Link
                key={name}
                to={href}
                aria-current={current ? 'page' : undefined}
                className={`group relative flex items-center justify-between py-3.5 text-[15px] font-medium transition-colors hover:text-emerald-700 ${current ? 'text-emerald-700' : 'text-slate-700'}`}
              >
                {name}
                <ChevronRight size={18} className="text-emerald-700 lg:hidden" />
                <span
                  className={`absolute bottom-1.5 hidden h-0.5 w-full rounded-full bg-emerald-600 transition-transform group-hover:scale-x-100 lg:block ${current ? '' : 'scale-x-0'}`}
                />
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <WhatsAppButton />
          <Link
            to="/#contact"
            className="flex items-center gap-2 rounded-full bg-[#08735c] px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-emerald-900 sm:px-6 sm:py-3 sm:text-sm"
          >
            Book Trips <ArrowUpRight className="hidden min-[360px]:block" size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="trip-progress pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-emerald-500"
      />
    </header>
  );
}

export default Navbar;
