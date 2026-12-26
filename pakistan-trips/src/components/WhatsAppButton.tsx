import React from 'react';
import { MessageCircle } from 'lucide-react';

// Import central JSON data for official contact number
import tripData from '../data/trips-data.json';
import { trackWhatsAppLead } from '../lib/whatsappLeads';
import { trackGAEvent } from '../lib/analytics';

export const WhatsAppButton: React.FC = () => {
  // Safe WhatsApp number extraction from JSON
  const rawContact = tripData.contact_numbers?.[0] || '03494886076';
  const whatsappNumber =
    '92' +
    String(rawContact)
      .replace(/[^0-9]/g, '')
      .replace(/^0/, '');

  // Default pre-filled message text
  const defaultMessage =
    'Assalam-o-Alaikum! I am visiting the My Pakistan Trips website and I would like to get more details about your upcoming tour packages and availability.';

  // Use direct phone number with encoded text query parameter
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;

  const trackInquiryClick = () => {
    trackGAEvent('whatsapp_click', { link_location: 'floating_button' });
    void trackWhatsAppLead({ source: 'floating_whatsapp_button', message: defaultMessage });
  };

  return (
    <div className="shrink-0 min-[84rem]:fixed min-[84rem]:bottom-6 min-[84rem]:right-6">
      <a
        href={whatsappUrl}
        onClick={trackInquiryClick}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative flex items-center justify-center size-10 rounded-full bg-emerald-100 text-emerald-800 transition-colors hover:bg-emerald-200 min-[84rem]:size-14 min-[84rem]:bg-emerald-500 min-[84rem]:text-white min-[84rem]:shadow-lg min-[84rem]:hover:bg-emerald-600 group"
      >
        <MessageCircle className="size-5 min-[84rem]:size-6" />

        {/* Tooltip on Hover */}
        <span className="absolute hidden min-[84rem]:block right-16 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
};

export default WhatsAppButton;
