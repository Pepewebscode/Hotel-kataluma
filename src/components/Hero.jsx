import { hotelData } from '../data/hotelData';
import BookingBar from './BookingBar';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/unnamed (1).jpg" // Usando una de las fotos proporcionadas
          alt="Hotel Kataluma Hero" 
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay sutil para mejorar legibilidad */}
        <div className="absolute inset-0 bg-hotel-navy/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-hotel-navyDark/80 via-transparent to-transparent"></div>
      </div>

      {/* Booking Bar (Centered in upper-middle area) */}
      <div className="absolute top-1/4 left-0 w-full z-20 px-4 md:px-8 flex justify-center">
        <div className="w-full max-w-5xl">
          <BookingBar />
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-48 md:mt-64 flex justify-start">
        <div className="max-w-2xl text-left fade-up-enter fade-up-enter-active">
          <h1 className="text-4xl md:text-6xl font-serif text-hotel-whiteWarm mb-6 leading-tight drop-shadow-md">
            {hotelData.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-hotel-ivory mb-10 font-light drop-shadow-sm leading-relaxed max-w-xl">
            {hotelData.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#booking" 
              className="bg-hotel-champagne text-hotel-navy font-semibold px-8 py-4 uppercase tracking-widest text-sm hover:bg-hotel-whiteWarm transition-colors text-center shadow-lg"
            >
              Reservar ahora
            </a>
            <a 
              href="#rooms" 
              className="border border-hotel-champagne text-hotel-whiteWarm font-semibold px-8 py-4 uppercase tracking-widest text-sm hover:bg-hotel-champagne/20 transition-colors text-center"
            >
              {hotelData.hero.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
