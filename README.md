# Ujian WebDev — Jelajah Hotel

**Nama:** Fathian Hanief  
**Kelas / Absen:** 14  
**Mapel:** Web Development — Assessment Sumatif Akhir Semester Ganjil 2026/2027  
**Sekolah:** SMKN 1 Cibinong

## Deskripsi

Landing page aplikasi web **Jelajah Hotel** dibangun dengan:

- React JS
- Vite
- Tailwind CSS

Fitur:

- Header navigasi (scroll ke section)
- Hero + Search Panel (live filter)
- Destinasi populer
- Daftar hotel (filter berdasarkan nama / kota / lokasi)
- Modal detail hotel
- Promo banner
- Footer

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`

## Struktur folder

```
src/
┌── components/
│   ┌── Header.jsx
│   ┌── Hero.jsx
│   ┌── SearchPanel.jsx
│   ┌── Destinations.jsx
│   ┌── HotelList.jsx
│   ┌── HotelCard.jsx
│   ┌── HotelDetailModal.jsx
│   ┌── Promo.jsx
│   ┌── Footer.jsx
│   └── SectionTitle.jsx
┌── data/
│   ┌── destinations.js
│   ┌── hotels.js
│   └── index.js
┌── utils/
│   └── formatCurrency.js
┌── App.jsx
┌── main.jsx
└── index.css
```

## Teknologi

- React 19
- Vite 8
- Tailwind CSS 4
