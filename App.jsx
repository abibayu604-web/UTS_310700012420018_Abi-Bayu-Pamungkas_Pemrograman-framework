import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Pendidikan from "./pages/Pendidikan";
import Pengalaman from "./pages/Pengalaman";
import Kontak from "./pages/Kontak";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pendidikan" element={<Pendidikan />} />
        <Route path="/pengalaman" element={<Pengalaman />} />
        <Route path="/kontak" element={<Kontak />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;