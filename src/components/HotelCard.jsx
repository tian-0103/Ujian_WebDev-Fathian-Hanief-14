import { formatCurrency } from "../utils/formatCurrency.js";

function HotelCard({ hotel, onDetail }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden
                    transition-all duration-300 ease-out
                    hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-100/50
                    hover:border-blue-200 cursor-pointer group">
      <div className="relative overflow-hidden">
        <img
          src={hotel.gambar}
          alt={hotel.nama}
          className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {hotel.badge && (
          <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2.5 py-1 rounded-full font-medium shadow">
            {hotel.badge}
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 text-yellow-400 text-sm mb-1">
          {"\u2605".repeat(hotel.bintang)}
        </div>

        <h3 className="font-bold text-gray-800 text-sm leading-snug group-hover:text-blue-700 transition-colors">
          {hotel.nama}
        </h3>
        <p className="text-xs text-gray-500 mt-1">{hotel.lokasi}</p>

        <div className="flex flex-wrap gap-1 mt-2">
          {hotel.fasilitas.slice(0, 3).map((f, i) => (
            <span
              key={i}
              className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-medium">
              {hotel.rating}
            </span>
            <span className="text-xs text-gray-500 ml-1">{hotel.label}</span>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
              {formatCurrency(hotel.harga)}
            </p>
            <p className="text-[10px] text-gray-400">per malam</p>
          </div>
        </div>

        <button
          onClick={() => onDetail(hotel)}
          className="w-full mt-3 border border-blue-600 text-blue-600 text-sm py-1.5 rounded-lg
                     hover:bg-blue-600 hover:text-white transition-all duration-200"
        >
          Lihat Detail
        </button>
      </div>
    </div>
  );
}

export default HotelCard;
