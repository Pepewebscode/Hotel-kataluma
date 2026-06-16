import { hotelData } from '../data/hotelData';
import { ArrowRight } from 'lucide-react';

export default function RoomsSection() {
  return (
    <section id="rooms" className="py-24 bg-hotel-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-4 block">Alojamiento</span>
          <h2 className="text-3xl md:text-5xl font-serif text-hotel-navy">Habitaciones diseñadas para tu descanso</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {hotelData.rooms.map((room) => (
            <div key={room.id} className="bg-hotel-whiteWarm shadow-sm hover:shadow-xl transition-shadow duration-500 group flex flex-col h-full rounded-sm overflow-hidden">
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-serif text-hotel-navy mb-3">{room.name}</h3>
                <p className="text-hotel-grayWarm text-sm leading-relaxed mb-6 flex-grow">
                  {room.description}
                </p>
                
                <ul className="grid grid-cols-2 gap-y-2 mb-8 text-xs text-hotel-charcoal/80 uppercase tracking-wide">
                  {room.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-hotel-champagne rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between items-center pt-6 border-t border-hotel-ivory">
                  <a href={`#room-${room.id}`} className="text-xs uppercase tracking-widest font-semibold text-hotel-navy flex items-center gap-2 hover:text-hotel-champagne transition-colors">
                    Ver detalles <ArrowRight size={14} />
                  </a>
                  <button className="text-xs uppercase tracking-widest bg-hotel-navy text-hotel-whiteWarm px-4 py-2 hover:bg-hotel-champagne hover:text-hotel-navy transition-colors">
                    Reservar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
