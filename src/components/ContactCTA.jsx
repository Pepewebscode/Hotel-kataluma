import { hotelData } from '../data/hotelData';

export default function ContactCTA() {
  return (
    <section id="contact" className="py-24 bg-hotel-ivory border-t border-b border-hotel-champagneLight">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-hotel-navy mb-6">
          Reserva tu próxima estancia
        </h2>
        <p className="text-lg text-hotel-grayWarm font-light mb-12">
          Contáctanos para consultar disponibilidad, habitaciones y atención personalizada.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a 
            href={hotelData.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold rounded-sm hover:bg-[#128C7E] transition-colors shadow-md"
          >
            Reservar por WhatsApp
          </a>
          <a 
            href={hotelData.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-hotel-navy text-hotel-whiteWarm px-8 py-4 uppercase tracking-widest text-sm font-semibold rounded-sm hover:bg-hotel-navyDark transition-colors shadow-md"
          >
            Ver Instagram
          </a>
          <a 
            href={hotelData.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-hotel-navy text-hotel-navy px-8 py-4 uppercase tracking-widest text-sm font-semibold rounded-sm hover:bg-hotel-navy hover:text-hotel-whiteWarm transition-colors"
          >
            Ver Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
