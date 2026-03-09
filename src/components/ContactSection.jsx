import { Phone, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-neutral-950 py-16 px-4">
      
      <div className="text-white max-w-4xl mx-auto text-center">

        <h3 className="text-3xl font-bold mb-3">Orari</h3>
      <div className="flex items-center gap-2 justify-center">
            Dal Lunedì alla Domenica: <br />
            12:00 - 14:30, <br /> 18:30 - 22:30
          </div>

        <h3 className="text-3xl font-bold mt-12 mb-6">Contatti</h3>

        <div className="flex flex-col md:flex-row justify-center gap-8">
          <a
          href="tel:+390456319169"
          className="flex items-center gap-2 justify-center hover:text-red-500 transition"
        >
          <Phone />
          <span>045 631 9169</span>
        </a>
          <a
            href="https://maps.google.com/?q=Str. Del Recioto 11, Negrar di Valpolicella"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 justify-center hover:text-red-500 transition"
          >
            <MapPin />
            <span>Str. Del Recioto 11, Negrar di Valpolicella (VR)</span>
          </a>
        </div>
      </div>
    </section>
  );
}