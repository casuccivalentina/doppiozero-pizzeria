import logo from "./assets/logo.jpeg";
import { Link, BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import IntroLogo from "./components/IntroLogo";

import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ViniPage from "./pages/Vini";
import LocationPage from "./pages/Location";
import ContattiPage from "./pages/Contatti";
import Lavora from "./pages/Lavora";
import Privacy from "./pages/Privacy";
import CookieBanner from "./components/CookieBanner";

import MenuHub from "./pages/MenuHub";
import MenuPizze from "./pages/MenuPizze";
import MenuCarne from "./pages/MenuCarne";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
<>
    <IntroLogo />

    <BrowserRouter>
  
  <div className=" bg-neutral-950 text-neutral-100"></div>
      <div className="min-h-screen bg-neutral-950 text-neutral-100">
        <Sidebar open={open} setOpen={setOpen} />

        {/* HEADER */}
        <header className="absolute top-0 left-0 w-full z-30 bg-black/80 backdrop-blur border-b border-white/10">
          <div className="flex items-center gap-4 p-4">
            <button
              className="text-white hover:text-red-600 transition-colors"
              onClick={() => setOpen(true)}
            >
              ☰
            </button>

            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="DoppioZero" className="h-10 w-auto" />
            </Link>
          </div>
        </header>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/menu" element={<MenuHub />} />
          <Route path="/menu/pizze" element={<MenuPizze />} />
          <Route path="/menu/carne" element={<MenuCarne />} />

          <Route path="/vini" element={<ViniPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/contatti" element={<ContattiPage />} />
          <Route path="/lavora" element={<Lavora />} />
          <Route path="/privacy" element={<Privacy />} />
          
        </Routes>
        <Footer />
        <CookieBanner />
      </div>
    </BrowserRouter>
</>
  );
}