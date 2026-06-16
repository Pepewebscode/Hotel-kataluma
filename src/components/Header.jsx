import { useState, useEffect } from 'react';
import { Menu, X, Globe, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { hotelData } from '../data/hotelData';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#home' },
    { name: 'Habitaciones', href: '#rooms' },
    { name: 'Experiencias', href: '#experience' },
    { name: 'Restaurante', href: '#dining' },
    { name: 'Ofertas', href: '#offers' },
    { name: 'Ubicación', href: '#location' },
    { name: 'Contacto', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-hotel-ivory shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo Area */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#home" className="flex items-center">
              <img 
                src="/hotel_kataluma_logo_transparente_hd.png"
                alt="Hotel Kataluma" 
                className="h-auto w-[130px] md:w-[220px] max-h-[80px] object-contain"
              />
            </a>
          </div>

          {/* Utility Menu & Desktop Navigation */}
          <div className="hidden md:flex flex-col items-end">
            {/* Top utilities */}
            <div className={`flex items-center gap-6 mb-2 text-xs uppercase tracking-widest ${isScrolled ? 'text-hotel-charcoal' : 'text-hotel-whiteWarm'}`}>
              {/* Social Icons */}
              <div className="flex items-center gap-3 border-r border-current pr-6">
                <a href={hotelData.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-hotel-champagne transition-colors" aria-label="Instagram">
                  <Instagram size={16} strokeWidth={1.5} />
                </a>
                <a href={hotelData.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-hotel-champagne transition-colors" aria-label="Facebook">
                  <Facebook size={16} strokeWidth={1.5} />
                </a>
                <a href={hotelData.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-hotel-champagne transition-colors" aria-label="WhatsApp">
                  <MessageCircle size={16} strokeWidth={1.5} />
                </a>
              </div>
              <a href="#contact" className="hover:text-hotel-champagne transition-colors">Ayuda / Contacto</a>
              <div className="flex items-center gap-1 cursor-pointer hover:text-hotel-champagne transition-colors">
                <Globe size={14} />
                <span>ES / EN</span>
              </div>
              <a href="#login" className="hover:text-hotel-champagne transition-colors">Acceso</a>
              <a href="#booking" className="bg-hotel-champagne text-hotel-navy px-4 py-1 rounded-full font-medium hover:bg-hotel-whiteWarm transition-colors">
                Reservar
              </a>
            </div>

            {/* Main Navigation */}
            <nav className="flex space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className={`text-sm uppercase tracking-wider font-medium hover:text-hotel-champagne transition-colors ${
                    isScrolled ? 'text-hotel-navy' : 'text-hotel-whiteWarm'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={isScrolled ? 'text-hotel-navy' : 'text-hotel-whiteWarm'}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-hotel-ivory shadow-lg absolute top-full left-0 w-full border-t border-hotel-champagneLight">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-3 text-base font-medium text-hotel-navy uppercase tracking-wider border-b border-hotel-champagneLight"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-6 flex flex-col gap-4 px-3">
               <a href="#booking" className="bg-hotel-navy text-hotel-whiteWarm text-center px-4 py-3 rounded uppercase tracking-wider text-sm">
                Reservar Ahora
              </a>
              <div className="flex justify-between text-hotel-charcoal text-sm">
                <span className="flex items-center gap-2"><Globe size={16}/> ES / EN</span>
                <span>Contacto</span>
              </div>
              <div className="flex justify-center gap-6 mt-4 pt-4 border-t border-hotel-champagneLight text-hotel-navy">
                <a href={hotelData.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-hotel-champagne transition-colors" aria-label="Instagram">
                  <Instagram size={20} strokeWidth={1.5} />
                </a>
                <a href={hotelData.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-hotel-champagne transition-colors" aria-label="Facebook">
                  <Facebook size={20} strokeWidth={1.5} />
                </a>
                <a href={hotelData.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-hotel-champagne transition-colors" aria-label="WhatsApp">
                  <MessageCircle size={20} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
