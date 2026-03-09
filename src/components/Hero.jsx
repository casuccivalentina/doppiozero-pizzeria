import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import homeImg from "../assets/home.jpeg";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center text-white">
      <img
        src={homeImg}
        alt="home"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* overlay gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative p-6 max-w-3xl"
      >
        <span className="inline-block mb-4 px-4 py-1 bg-red-600/90 rounded-full text-sm">
         PIZZA | CUCINA
        </span>

        <h1 className="text-4xl sm:text-4xl md:text-6xl lg:text-6xl font-bold leading-tight">
  Gusto, equilibrio e autenticità
</h1>
        <h3 className=" mb-4 leading-tight">
          DAL FORNO ALLA GRIGLIA
        </h3>

        
        <p className="mt-20 mb-4 text-lg text-neutral-200">
          Nel cuore della Valpolicella
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/menu"
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold"
          >
            Scopri il menù
          </Link>

          <a
            href="#location"
            className="bg-white/10 backdrop-blur px-6 py-3 rounded-xl border border-white/30"
          >
            Dove siamo
          </a>
        </div>
      </motion.div>
    </section>
  );
}