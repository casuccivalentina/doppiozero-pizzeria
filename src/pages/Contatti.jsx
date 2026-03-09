import { Link } from "react-router-dom";
import ContactSection from "../components/ContactSection";

export default function ContattiPage() {
  return (
    <>
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <Link
          to="/"
          className="inline-block mb-6 text-red-600 hover:underline"
        >
          ← Torna alla home
        </Link>
      </div>

      <ContactSection />
    </>
  );
}