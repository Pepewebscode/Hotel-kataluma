export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-hotel-navy text-hotel-whiteWarm relative overflow-hidden">
      {/* Elemento decorativo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-hotel-champagne/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-hotel-champagne/5 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="order-2 lg:order-1 flex grid grid-cols-2 gap-4">
            <img src="/unnamed (2).jpg" alt="Experiencia 1" className="w-full h-64 md:h-80 object-cover mt-8 rounded-sm shadow-xl hover:-translate-y-2 transition-transform duration-500" />
            <img src="/unnamed (5).jpg" alt="Experiencia 2" className="w-full h-64 md:h-80 object-cover rounded-sm shadow-xl hover:-translate-y-2 transition-transform duration-500" />
          </div>

          <div className="order-1 lg:order-2 lg:pl-10">
            <span className="text-hotel-champagne uppercase tracking-widest text-xs font-bold mb-4 block">Experiencia</span>
            <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight text-hotel-whiteWarm">
              Una experiencia cálida y sofisticada
            </h2>
            <div className="space-y-6 text-hotel-ivory/80 font-light leading-relaxed">
              <p>
                Diseñamos un entorno donde la tranquilidad y el confort son la prioridad. Cada rincón del Hotel Kataluma ha sido pensado para asegurar un descanso reparador, envolviendo a nuestros huéspedes en una atmósfera de exclusividad.
              </p>
              <p>
                Disfruta de espacios diseñados para viajeros exigentes, atención cercana que anticipa tus necesidades y una estancia que recordarás con agrado.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="border-l border-hotel-champagne pl-4">
                <h4 className="font-serif text-xl mb-2 text-hotel-champagneLight">Descanso y confort</h4>
                <p className="text-xs text-hotel-ivory/60">Habitaciones preparadas para su máximo reposo.</p>
              </div>
              <div className="border-l border-hotel-champagne pl-4">
                <h4 className="font-serif text-xl mb-2 text-hotel-champagneLight">Atención cercana</h4>
                <p className="text-xs text-hotel-ivory/60">Servicio personalizado y cálido en todo momento.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
