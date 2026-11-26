import HotelCard from "./HotelCard";
import SectionTitle from "./SectionTitle";

function HotelList({ hotels, onDetail, filterKota }) {
  const judul = filterKota
    ? `Hotel pilihan: ${filterKota}`
    : "Rekomendasi penginapan";

  return (
    <section id="hotel" className="max-w-7xl mx-auto px-4 py-8">
      <SectionTitle
        badge="PILIHAN UNTUK ANDA"
        title={judul}
        subtitle="Akomodasi pilihan dengan ulasan dan harga terbaik."
      />
      <p className="text-sm text-gray-500 mb-4">
        {hotels.length} penginapan ditemukan
      </p>

      {hotels.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200">
          <p className="text-4xl mb-3">🏨</p>
          <p className="text-slate-600 font-medium">Tidak ada hotel ditemukan</p>
          <p className="text-sm text-slate-400 mt-1">
            Coba kata kunci lain, misalnya Bali, Bandung, atau Gaia
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} onDetail={onDetail} />
          ))}
        </div>
      )}
    </section>
  );
}

export default HotelList;
