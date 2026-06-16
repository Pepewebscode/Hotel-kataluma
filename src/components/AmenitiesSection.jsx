import { hotelData } from '../data/hotelData';
import { Wifi, Wind, Car, ConciergeBell, Sparkles, Coffee } from 'lucide-react';

const iconMap = {
  Wifi: <Wifi size={32} strokeWidth={1.5} />,
  Wind: <Wind size={32} strokeWidth={1.5} />,
  Car: <Car size={32} strokeWidth={1.5} />,
  ConciergeBell: <ConciergeBell size={32} strokeWidth={1.5} />,
  Sparkles: <Sparkles size={32} strokeWidth={1.5} />,
  Coffee: <Coffee size={32} strokeWidth={1.5} />,
};

export default function AmenitiesSection() {
  return (
    <section className="py-24 bg-hotel-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-4 block">Servicios</span>
        <h2 className="text-3xl md:text-5xl font-serif text-hotel-navy mb-16">Amenidades Principales</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-4">
          {hotelData.amenities.map((amenity, index) => (
            <div key={index} className="flex flex-col items-center justify-center p-6 border border-hotel-champagneLight bg-hotel-whiteWarm hover:shadow-md transition-shadow rounded-sm group">
              <div className="text-hotel-navy mb-4 group-hover:text-hotel-champagne transition-colors">
                {iconMap[amenity.icon]}
              </div>
              <h4 className="text-sm font-medium text-hotel-charcoal uppercase tracking-wide text-center">
                {amenity.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
