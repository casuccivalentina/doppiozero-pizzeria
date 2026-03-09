import { useEffect, useState } from "react";
import logo from "../assets/logo2.jpeg";

export default function IntroLogo() {
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setOpen(true), 300);   // apre finestra
    const t2 = setTimeout(() => setHide(true), 350);  // dissolve finale

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black flex items-center justify-center
      transition-opacity duration-700 ${hide ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      {/* finestra che si apre */}
      <div
        className={`absolute inset-0 transition-[clip-path] duration-[1400ms] ease-[cubic-bezier(.77,0,.18,1)]
        ${open
          ? "clip-open"
          : "clip-closed"
        }`}
      />

      {/* logo */}
      <img
        src={logo}
        alt="DoppioZero"
        className="absolute inset-0 w-full h-full object-contain"
      />
    </div>
  );
}