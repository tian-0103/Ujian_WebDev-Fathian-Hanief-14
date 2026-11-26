import SearchPanel from "./SearchPanel";

function Hero({ keyword, onSearch }) {
  return (
    <section className="relative text-white pt-20 pb-28 px-4 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/85 via-blue-900/75 to-blue-800/60" />

      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-xl">
          <p className="text-sm text-blue-200 mb-2 font-medium tracking-wide">
            Waktunya liburan, waktunya hemat
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3 drop-shadow">
            Temukan tempat<br />
            istirahat <span className="text-orange-400">terbaik.</span>
          </h1>
          <p className="text-sm text-blue-100/90 mb-2 max-w-md leading-relaxed">
            Jelajah ribuan hotel dan penginapan pilihan untuk perjalanan yang lebih berkesan.
          </p>
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto mt-10">
        <SearchPanel keyword={keyword} onSearch={onSearch} />
      </div>
    </section>
  );
}

export default Hero;
