import { Instagram, Facebook, Music2 } from "lucide-react";

export default function FollowUs() {
  return (
    <section className="py-20 bg-neutral-950 text-white text-center">
      <h3 className="text-3xl font-bold mb-4">Follow us</h3>

      <div className="flex justify-center gap-8 flex-wrap">
        <a
          href="https://instagram.com/doppiozeronegrar"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-xl hover:bg-red-600 hover:text-black transition"
        >
          <Instagram className="w-5 h-5" />
          Instagram
        </a>

        <a
          href="https://facebook.com/Doppio-Zero-pizzeria-Negrar-61566999672534"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-xl hover:bg-red-600 hover:text-black transition"
        >
          <Facebook className="w-5 h-5" />
          Facebook
        </a>

        <a
          href="https://www.tiktok.com/@doppiozero_official"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-xl hover:bg-red-600 hover:text-black transition"
        >
          <Music2 className="w-5 h-5" />
          TikTok
        </a>
      </div>
    </section>
  );
}