function Header() {
  function scrollTo(id) {
    const elemen = document.getElementById(id);
    if (elemen) {
      elemen.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <header className="bg-white/95 backdrop-blur sticky top-0 z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md">
            J
          </div>
          <span className="text-xl font-bold text-slate-800">
            jelajah<span className="text-orange-500">.</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          <button onClick={() => scrollTo("hotel")} className="hover:text-blue-600 transition">
            Hotel
          </button>
          <button onClick={() => scrollTo("destinasi")} className="hover:text-blue-600 transition">
            Destinasi
          </button>
          <button onClick={() => scrollTo("promo")} className="hover:text-blue-600 transition">
            Promo
          </button>
          <button onClick={() => scrollTo("footer")} className="hover:text-blue-600 transition">
            Pusat Bantuan
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden sm:block text-sm text-slate-600 hover:text-blue-600 transition">
            Daftarkan properti
          </button>
          <button className="px-4 py-1.5 border-2 border-blue-600 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-50 transition">
            Masuk
          </button>
          <button className="px-4 py-1.5 bg-blue-600 text-white rounded-full text-sm font-medium hover:bg-blue-700 transition shadow-sm">
            Buat akun
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
