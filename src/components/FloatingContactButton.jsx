import { hotelData } from '../data/hotelData';
import { MessageCircle } from 'lucide-react';

export default function FloatingContactButton() {
  return (
    <a
      href={hotelData.contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#128C7E] hover:-translate-y-1 transition-all duration-300 group flex items-center justify-center"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} />
      {/* Sutil tooltip en desktop */}
      <span className="absolute right-full mr-4 bg-hotel-charcoal text-hotel-whiteWarm text-xs font-semibold px-3 py-2 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none hidden md:block shadow-lg">
        ¿Necesitas ayuda?
      </span>
    </a>
  );
}
