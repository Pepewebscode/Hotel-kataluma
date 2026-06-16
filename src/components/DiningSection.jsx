export default function DiningSection() {
  return (
    <section id="dining" className="py-24 bg-hotel-whiteWarm border-b border-hotel-champagneLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <span className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-4 block">Gastronomía</span>
            <h2 className="text-3xl md:text-5xl font-serif text-hotel-navy mb-6 leading-tight">Sabores para comenzar el día</h2>
            <p className="text-hotel-grayWarm text-lg font-light leading-relaxed mb-6">
              Disfruta una experiencia gastronómica práctica y agradable durante tu estancia.
            </p>
            {/* Nota para el editor/cliente */}
            <div className="bg-hotel-ivory p-4 border-l-4 border-hotel-champagne text-sm text-hotel-charcoal/70 italic mt-8">
              Nota: Reemplazar este texto por información real del restaurante, desayuno o servicio de alimentos del hotel.
            </div>
            
            <button className="mt-8 border-b border-hotel-navy text-hotel-navy uppercase tracking-widest text-xs font-semibold pb-1 hover:text-hotel-champagne hover:border-hotel-champagne transition-colors">
              Conocer más
            </button>
          </div>
          
          <div className="md:w-1/2 w-full h-[400px] overflow-hidden rounded-sm relative group">
            <img 
              src="/Gastronomia.jpg" 
              alt="Desayuno o Restaurante" 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-hotel-navy/10 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
