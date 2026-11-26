function Footer() {
  return (
    <footer id="footer" className="bg-slate-900 text-white mt-8">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-3">
            jelajah<span className="text-orange-400">.</span>
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Teman perjalanan untuk menemukan penginapan yang tepat, nyaman, dan sesuai anggaran.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm text-slate-200">Jelajahi</h4>
          <ul className="text-xs text-slate-400 space-y-2">
            <li className="hover:text-white cursor-pointer transition">Hotel Indonesia</li>
            <li className="hover:text-white cursor-pointer transition">Promo hotel</li>
            <li className="hover:text-white cursor-pointer transition">Destinasi populer</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm text-slate-200">Bantuan</h4>
          <ul className="text-xs text-slate-400 space-y-2">
            <li className="hover:text-white cursor-pointer transition">Pusat bantuan</li>
            <li className="hover:text-white cursor-pointer transition">Cara pemesanan</li>
            <li className="hover:text-white cursor-pointer transition">Kebijakan pembatalan</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm text-slate-200">Hubungi kami</h4>
          <ul className="text-xs text-slate-400 space-y-2">
            <li>Senin–Minggu, 24 jam</li>
            <li className="text-orange-400 font-medium">0800-123-456</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 text-center text-xs text-slate-500 py-5">
        © 2026 Jelajah. Semua hak dilindungi undang-undang.
      </div>
    </footer>
  );
}

export default Footer;
