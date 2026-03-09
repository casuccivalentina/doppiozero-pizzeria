import logo from "../assets/logo.jpeg";
import { Link } from "react-router-dom";
import { Menu, Phone, MapPin, Wine, Map, Briefcase } from "lucide-react";

export default function Sidebar({ open, setOpen }) {
  return (
    <>
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-black shadow-2xl z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b flex items-center justify-between">
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
            <img src={logo} alt="DoppioZero" className="h-8 w-auto" />
        </Link>

  <button className="text-white hover:text-red-600" onClick={() => setOpen(false)}>✕</button>
</div>

        <nav className="flex flex-col p-6 gap-6 text-lg">
        <Link
        to="/"
        onClick={() => setOpen(false)}
        className="flex items-center gap-3 text-white hover:text-red-600"
        >
        Home
        </Link>

        <Link to="/menu" onClick={() => setOpen(false)} className="flex items-center gap-3 text-white hover:text-red-600">
                <Menu /> Menu
        </Link>

        <Link to="/vini" onClick={() => setOpen(false)} className="flex items-center gap-3 text-white hover:text-red-600">
            <Wine /> Vini
        </Link>

        <Link to="/location" onClick={() => setOpen(false)} className="flex items-center gap-3 text-white hover:text-red-600">
            <Map /> Location
        </Link>

        <Link to="/contatti" onClick={() => setOpen(false)} className="flex items-center gap-3 text-white hover:text-red-600">
            <Phone /> Contatti
        </Link>

        <Link
      to="/lavora"
      onClick={() => setOpen(false)}
      className="flex items-center gap-3 text-white hover:text-red-600"
    >
      <Briefcase /> Lavora con noi
    </Link>
        </nav>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}