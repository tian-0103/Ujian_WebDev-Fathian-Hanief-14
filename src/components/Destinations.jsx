import destinations from "../data/destinations";
import SectionTitle from "./SectionTitle";

function Destinations() {
  return (
    <section id="destinasi" className="max-w-7xl mx-auto px-4 py-12">
      <SectionTitle
        badge="JELAJAHI INDONESIA"
        title="Destinasi populer"
        subtitle="Temukan tempat menarik untuk perjalanan berikutnya."
        rightLink="Lihat semua"
      />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {destinations.map((item) => (
          <div
            key={item.id}
            className="relative rounded-2xl overflow-hidden h-48 group cursor-pointer"
          >
            <img
              src={item.gambar}
              alt={item.nama}
              className="w-full h-full object-cover group-hover:scale-105 transition"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-3 left-3 text-white">
              <p className="font-bold text-lg">{item.nama}</p>
              <p className="text-xs opacity-80">{item.jumlah}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;
