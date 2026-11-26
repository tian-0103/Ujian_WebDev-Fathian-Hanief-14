function Promo() {
  return (
    <section id="promo" className="max-w-7xl mx-auto px-4 py-10">
      <div className="bg-gradient-to-r from-orange-500 via-orange-500 to-amber-400 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-100 mb-2">
            PENAWARAN TERBATAS
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold leading-snug">
            Liburan lebih hemat,<br />cerita lebih banyak.
          </h2>
          <p className="text-sm text-orange-50 mt-3 max-w-md">
            Nikmati promo pilihan untuk hotel favorit. Semarakkan perjalanan Anda sejak hari ini.
          </p>
          <button className="mt-5 bg-white text-orange-600 px-6 py-2.5 rounded-full text-sm font-bold hover:bg-orange-50 transition shadow">
            Jelajahi promo
          </button>
        </div>
      </div>
    </section>
  );
}

export default Promo;
