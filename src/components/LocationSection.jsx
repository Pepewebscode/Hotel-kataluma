import { hotelData } from '../data/hotelData';

export default function LocationSection() {
  return (
    <section id="location" className="py-24 bg-hotel-whiteWarm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/3">
            <span className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-4 block">Ubicación</span>
            <h2 className="text-3xl md:text-5xl font-serif text-hotel-navy mb-8">Cómo llegar</h2>
            <p className="text-hotel-grayWarm font-light leading-relaxed mb-8">
              Hotel Kataluma Delicias se encuentra en una zona pensada para facilitar tu estancia, con acceso rápido a puntos clave de la ciudad.
            </p>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-hotel-navy font-semibold uppercase tracking-widest text-xs mb-2">Dirección</h4>
                <p className="text-hotel-charcoal/80 text-sm">{hotelData.contact.address}</p>
              </div>
              <button className="border border-hotel-navy text-hotel-navy uppercase tracking-widest text-xs font-semibold px-6 py-3 hover:bg-hotel-navy hover:text-hotel-whiteWarm transition-colors">
                Ver en Google Maps
              </button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="lg:w-2/3 w-full h-[400px] md:h-[500px] bg-hotel-ivory relative rounded-sm overflow-hidden border border-hotel-champagneLight flex items-center justify-center">
            <div className="text-center p-8 bg-hotel-whiteWarm shadow-sm border border-hotel-champagneLight max-w-sm">
              <span className="text-hotel-champagne block mb-2">🗺️</span>
              <p className="text-hotel-navy font-serif text-xl mb-2">Mapa de Ubicación</p>
              <p className="text-hotel-grayWarm text-xs uppercase tracking-wide">
                Reemplazar con iframe de Google Maps
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
