import { hotelData } from '../data/hotelData';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-hotel-navy text-hotel-whiteWarm pt-16 pb-8 border-t-[8px] border-hotel-champagne">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <img 
              src="/hotel_kataluma_logo_transparente_hd.png"
              alt="Hotel Kataluma" 
              className="h-auto w-[180px] object-contain bg-hotel-whiteWarm p-4 rounded mb-6"
            />
            <p className="text-hotel-ivory/70 text-sm font-light leading-relaxed">
              Un hotel boutique diseñado para ofrecer confort, descanso y una atención inigualable en Delicias.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-6">Navegación</h4>
            <ul className="space-y-3 text-sm text-hotel-ivory/80">
              <li><a href="#home" className="hover:text-hotel-champagne transition-colors">Inicio</a></li>
              <li><a href="#rooms" className="hover:text-hotel-champagne transition-colors">Habitaciones</a></li>
              <li><a href="#experience" className="hover:text-hotel-champagne transition-colors">Experiencia</a></li>
              <li><a href="#dining" className="hover:text-hotel-champagne transition-colors">Restaurante</a></li>
              <li><a href="#offers" className="hover:text-hotel-champagne transition-colors">Ofertas</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-6">Contacto</h4>
            <ul className="space-y-4 text-sm text-hotel-ivory/80 font-light">
              <li className="flex flex-col">
                <span className="text-hotel-ivory/50 text-xs mb-1 uppercase tracking-wider">Dirección</span>
                <span>{hotelData.contact.address}</span>
              </li>
              <li className="flex flex-col">
                <span className="text-hotel-ivory/50 text-xs mb-1 uppercase tracking-wider">Teléfono</span>
                <a href={`tel:${hotelData.contact.phone.replace(/\D/g,'')}`} className="hover:text-hotel-champagne transition-colors">{hotelData.contact.phone}</a>
              </li>
              <li className="flex flex-col">
                <span className="text-hotel-ivory/50 text-xs mb-1 uppercase tracking-wider">Email</span>
                <a href={`mailto:${hotelData.contact.email}`} className="hover:text-hotel-champagne transition-colors">{hotelData.contact.email}</a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-6">Síguenos</h4>
            <div className="flex gap-4 mb-8">
              <a href={hotelData.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-hotel-ivory/30 flex items-center justify-center rounded-sm hover:border-hotel-champagne hover:text-hotel-champagne transition-colors" aria-label="Instagram">
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a href={hotelData.social.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-hotel-ivory/30 flex items-center justify-center rounded-sm hover:border-hotel-champagne hover:text-hotel-champagne transition-colors" aria-label="Facebook">
                <Facebook size={18} strokeWidth={1.5} />
              </a>
              <a href={hotelData.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-hotel-ivory/30 flex items-center justify-center rounded-sm hover:border-hotel-champagne hover:text-hotel-champagne transition-colors" aria-label="WhatsApp">
                <MessageCircle size={18} strokeWidth={1.5} />
              </a>
            </div>
            <a href="#privacidad" className="text-xs text-hotel-ivory/50 hover:text-hotel-champagne transition-colors underline">
              Aviso de Privacidad
            </a>
          </div>

        </div>

        <div className="border-t border-hotel-ivory/10 pt-8 text-center text-xs text-hotel-ivory/50">
          <p>© {currentYear} Hotel Kataluma Delicias. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
