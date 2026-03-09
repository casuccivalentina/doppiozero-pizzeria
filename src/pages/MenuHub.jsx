import { Link } from "react-router-dom";
import pizzeBg from "../assets/MenuPizza.jpeg";
import carneBg from "../assets/carne-hub.jpeg";

export default function MenuHub() {
  return (
    <section className="min-h-screen bg-neutral-950 flex items-center justify-center px-6">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8">
        
        {/* PIZZE */}
        <Link
          to="/menu/pizze"
          className="relative h-80 rounded-2xl overflow-hidden group"
        >
          <img
            src={pizzeBg}
            alt="Pizze"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition"
          />
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition" />

          <div className="relative h-full flex items-center justify-center">
            <h2 className="text-white text-3xl tracking-[0.3em]">
              LE PIZZE
            </h2>
          </div>
        </Link>

        {/* CARNE */}
        <Link
          to="/menu/carne"
          className="relative h-80 rounded-2xl overflow-hidden group"
        >
          <img
            src={carneBg}
            alt="Carne"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition"
          />
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition" />

          <div className="relative h-full flex items-center justify-center">
            <h2 className="text-white text-3xl tracking-[0.3em]">
              ANTIPASTI & CARNE
            </h2>
          </div>
        </Link>

      </div>
    </section>
  );
}