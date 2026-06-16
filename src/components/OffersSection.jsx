import { hotelData } from '../data/hotelData';

export default function OffersSection() {
  return (
    <section id="offers" className="py-24 bg-hotel-whiteWarm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-4 block">Promociones</span>
            <h2 className="text-3xl md:text-5xl font-serif text-hotel-navy">Ofertas y estancias especiales</h2>
          </div>
          <button className="hidden md:block border border-hotel-navy text-hotel-navy uppercase tracking-widest text-xs font-semibold px-6 py-3 hover:bg-hotel-navy hover:text-hotel-whiteWarm transition-colors">
            Ver todas
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hotelData.offers.map((offer, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative h-80 overflow-hidden rounded-sm mb-6">
                <img 
                  src={offer.image} 
                  alt={offer.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hotel-navyDark/80 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-serif text-hotel-whiteWarm mb-2">{offer.title}</h3>
                </div>
              </div>
              <p className="text-hotel-grayWarm text-sm mb-4 leading-relaxed">
                {offer.description}
              </p>
              <span className="text-hotel-navy uppercase tracking-widest text-xs font-semibold group-hover:text-hotel-champagne transition-colors flex items-center gap-2">
                Consultar oferta <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <button className="border border-hotel-navy text-hotel-navy uppercase tracking-widest text-xs font-semibold px-6 py-3 w-full">
            Ver todas las ofertas
          </button>
        </div>
      </div>
    </section>
  );
}
