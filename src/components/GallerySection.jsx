import { hotelData } from '../data/hotelData';

export default function GallerySection() {
  return (
    <section className="py-24 bg-hotel-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-4 block">Galería</span>
          <h2 className="text-3xl md:text-5xl font-serif text-hotel-navy">Nuestros Espacios</h2>
        </div>

        {/* Masonry-like Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2 md:row-span-2 h-[400px] md:h-auto overflow-hidden group rounded-sm">
            <img src={hotelData.gallery[0]} alt="Gallery 1" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="h-[250px] overflow-hidden group rounded-sm">
            <img src={hotelData.gallery[1]} alt="Gallery 2" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="h-[250px] overflow-hidden group rounded-sm">
            <img src={hotelData.gallery[2]} alt="Gallery 3" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="md:col-span-2 h-[300px] overflow-hidden group rounded-sm">
            <img src={hotelData.gallery[3]} alt="Gallery 4" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
      </div>
    </section>
  );
}
