import { formatCurrency } from "../utils/formatCurrency.js";

function HotelDetailModal({ hotel, onClose }) {
  if (!hotel) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-xl">
        <div className="relative">
          <img src={hotel.gambar} alt={hotel.nama} className="w-full h-52 object-cover" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow"
          >
            ✕
          </button>
        </div>
        <div className="p-5">
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-medium">
            {hotel.rating} {hotel.label}
          </span>
          <h2 className="text-xl font-bold mt-2">{hotel.nama}</h2>
          <p className="text-sm text-gray-500">{hotel.lokasi}</p>

          <p className="text-sm font-semibold mt-4 mb-2">Fasilitas unggulan</p>
          <div className="flex flex-wrap gap-2">
            {hotel.fasilitas.map((f, i) => (
              <span key={i} className="text-xs border px-3 py-1 rounded-full text-gray-600">
                {f}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between mt-5">
            <div>
              <p className="text-xs text-gray-500">Harga mulai dari</p>
              <p className="text-xl font-bold">{formatCurrency(hotel.harga)}</p>
              <p className="text-xs text-gray-400">per malam · data simulasi</p>
            </div>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl font-medium">
              Pesan sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetailModal;
