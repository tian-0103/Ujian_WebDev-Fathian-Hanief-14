import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import HotelList from "./components/HotelList";
import Promo from "./components/Promo";
import Footer from "./components/Footer";
import HotelDetailModal from "./components/HotelDetailModal";
import hotels from "./data/hotels";

function App() {
  const [keyword, setKeyword] = useState("");
  const [selectedHotel, setSelectedHotel] = useState(null);

  const hasilHotel = hotels.filter((hotel) => {
    const cocokNama = hotel.nama.toLowerCase().includes(keyword.toLowerCase());
    const cocokKota = hotel.kota.toLowerCase().includes(keyword.toLowerCase());
    const cocokLokasi = hotel.lokasi.toLowerCase().includes(keyword.toLowerCase());
    return cocokNama || cocokKota || cocokLokasi;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero keyword={keyword} onSearch={setKeyword} />
      <Destinations />
      <HotelList
        hotels={hasilHotel}
        filterKota={keyword}
        onDetail={setSelectedHotel}
      />
      <Promo />
      <Footer />
      <HotelDetailModal
        hotel={selectedHotel}
        onClose={() => setSelectedHotel(null)}
      />
    </div>
  );
}

export default App;
