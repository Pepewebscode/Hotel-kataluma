import { hotelData } from '../data/hotelData';

export default function IntroSection() {
  return (
    <section className="py-24 md:py-32 bg-hotel-whiteWarm text-hotel-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-serif text-hotel-navy mb-8 leading-tight">
              {hotelData.intro.title}
            </h2>
            <p className="text-lg text-hotel-grayWarm mb-10 font-light leading-relaxed">
              {hotelData.intro.description}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-hotel-champagne pt-10">
              {hotelData.intro.highlights.map((highlight, index) => (
                <div key={index} className="flex flex-col items-start">
                  <div className="w-8 h-[1px] bg-hotel-champagne mb-4"></div>
                  <span className="text-sm uppercase tracking-wider font-medium text-hotel-navy">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="lg:w-1/2 w-full h-[500px] md:h-[600px] overflow-hidden rounded-sm hover-zoom relative">
            <img 
              src="/unnamed (4).jpg" 
              alt="Hotel Interior" 
              className="w-full h-full object-cover"
            />
            {/* Sutil borde decorativo */}
            <div className="absolute inset-4 border border-hotel-whiteWarm/30 z-10 pointer-events-none"></div>
          </div>

        </div>
      </div>
    </section>
  );
}
