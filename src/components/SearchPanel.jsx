function SearchPanel({ keyword, onSearch }) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-5 flex flex-wrap gap-3 items-end border border-slate-100">
      <div className="flex-1 min-w-[180px]">
        <label className="text-[11px] text-slate-500 mb-1.5 block font-semibold tracking-wide">
          DESTINASI / NAMA HOTEL
        </label>
        <input
          type="text"
          value={keyword}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Ketik Bali / Bandung / Gaia..."
          className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        />
      </div>

      <div className="min-w-[130px]">
        <label className="text-[11px] text-slate-500 mb-1.5 block font-semibold tracking-wide">CHECK-IN</label>
        <input type="date" defaultValue="2026-12-12"
          className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800" />
      </div>

      <div className="min-w-[130px]">
        <label className="text-[11px] text-slate-500 mb-1.5 block font-semibold tracking-wide">CHECK-OUT</label>
        <input type="date" defaultValue="2026-12-15"
          className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800" />
      </div>

      <div className="min-w-[140px]">
        <label className="text-[11px] text-slate-500 mb-1.5 block font-semibold tracking-wide">TAMU & KAMAR</label>
        <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-800">
          <option>2 Dewasa, 1 Kamar</option>
          <option>1 Dewasa, 1 Kamar</option>
          <option>3 Dewasa, 2 Kamar</option>
        </select>
      </div>

      <button className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white px-8 py-2.5 rounded-xl font-semibold shadow-md shadow-orange-200 transition">
        Cari
      </button>
    </div>
  );
}

export default SearchPanel;
