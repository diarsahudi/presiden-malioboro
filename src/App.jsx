import "./styles/global.css";

import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import Quote from "./components/Quote";
import Profile from "./components/Profile";
import Timeline from "./components/Timeline";
import Malioboro from "./components/Malioboro";
import Persada from "./components/Persada";
import Teaching from "./components/Teaching";
import Bali from "./components/Bali";
import Legacy from "./components/Legacy";
import Monument from "./components/Monument";
import NolKoma from "./components/NolKoma";
import Closing from "./components/Closing";
import Footer from "./components/Footer";


function App() {
  return (
    <>

      {/* 1. Pembuka */}
      <Hero />


      {/* 2. Pengantar mengenal Umbu */}
      <Welcome />


      {/* 3. Kutipan reflektif */}
      <Quote />


      {/* 4. Profil Umbu Landu Paranggi */}
      <Profile />


      {/* 5. Perjalanan waktu */}
      <Timeline />


      {/* 6. Malioboro sebagai ruang kebudayaan */}
      <Malioboro />


      {/* 7. Persada Studi Klub */}
      <Persada />


      {/* 8. Cara Umbu membimbing generasi muda */}
      <Teaching />


      {/* 9. Pengabdian di Bali */}
      <Bali />


      {/* 10. Nilai dan warisan Umbu */}
      <Legacy />


      {/* 11. Alasan hadirnya mock-up monumen */}
      <Monument />


      {/* 12. Festival 0, - Nol Koma */}
      <NolKoma />


      {/* 13. Penutup reflektif */}
      <Closing />


      {/* 14. Identitas penggagas */}
      <Footer />

    </>
  );
}


export default App;