import { Calendar, User, Users } from 'lucide-react';

export default function BookingBar() {
  return (
    <div className="bg-hotel-ivory/95 backdrop-blur-sm p-4 md:p-2 rounded-sm shadow-2xl flex flex-col md:flex-row items-center gap-4 md:gap-2">
      
      {/* Llegada */}
      <div className="flex-1 w-full md:w-auto px-4 py-2 border-b md:border-b-0 md:border-r border-hotel-champagne/30">
        <label className="block text-xs uppercase tracking-wider text-hotel-grayWarm mb-1">Llegada</label>
        <div className="flex items-center gap-2 text-hotel-navy font-medium">
          <Calendar size={16} className="text-hotel-champagne" />
          <input 
            type="text" 
            placeholder="Seleccione fecha" 
            className="bg-transparent border-none outline-none text-sm w-full placeholder-hotel-navy/50 focus:ring-0"
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => (e.target.type = "text")}
          />
        </div>
      </div>

      {/* Salida */}
      <div className="flex-1 w-full md:w-auto px-4 py-2 border-b md:border-b-0 md:border-r border-hotel-champagne/30">
        <label className="block text-xs uppercase tracking-wider text-hotel-grayWarm mb-1">Salida</label>
        <div className="flex items-center gap-2 text-hotel-navy font-medium">
          <Calendar size={16} className="text-hotel-champagne" />
          <input 
            type="text" 
            placeholder="Seleccione fecha" 
            className="bg-transparent border-none outline-none text-sm w-full placeholder-hotel-navy/50 focus:ring-0"
            onFocus={(e) => (e.target.type = "date")}
            onBlur={(e) => (e.target.type = "text")}
          />
        </div>
      </div>

      {/* Adultos */}
      <div className="flex-1 w-full md:w-auto px-4 py-2 border-b md:border-b-0 md:border-r border-hotel-champagne/30">
        <label className="block text-xs uppercase tracking-wider text-hotel-grayWarm mb-1">Adultos</label>
        <div className="flex items-center gap-2 text-hotel-navy font-medium">
          <User size={16} className="text-hotel-champagne" />
          <select className="bg-transparent border-none outline-none text-sm w-full cursor-pointer focus:ring-0 appearance-none">
            <option>1 Adulto</option>
            <option selected>2 Adultos</option>
            <option>3 Adultos</option>
            <option>4 Adultos</option>
          </select>
        </div>
      </div>

      {/* Niños */}
      <div className="flex-1 w-full md:w-auto px-4 py-2 border-b md:border-b-0 md:border-r border-hotel-champagne/30">
        <label className="block text-xs uppercase tracking-wider text-hotel-grayWarm mb-1">Niños</label>
        <div className="flex items-center gap-2 text-hotel-navy font-medium">
          <Users size={16} className="text-hotel-champagne" />
          <select className="bg-transparent border-none outline-none text-sm w-full cursor-pointer focus:ring-0 appearance-none">
            <option selected>0 Niños</option>
            <option>1 Niño</option>
            <option>2 Niños</option>
            <option>3 Niños</option>
          </select>
        </div>
      </div>

      {/* Botón */}
      <div className="w-full md:w-auto px-2 py-2 mt-2 md:mt-0">
        <button className="w-full bg-hotel-navy text-hotel-whiteWarm font-semibold uppercase tracking-wider text-xs px-8 py-4 md:py-3 hover:bg-hotel-navyDark transition-colors rounded-sm whitespace-nowrap">
          Buscar disponibilidad
        </button>
      </div>

    </div>
  );
}
