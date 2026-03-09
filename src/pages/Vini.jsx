import { Link } from "react-router-dom";
import ViniSection from "../components/ViniSection";

export default function ViniPage() {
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

      <ViniSection />
    </>
  );
}