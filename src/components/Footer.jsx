import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 py-8 text-center">
      <p>© {new Date().getFullYear()} Pizzeria DoppioZero</p>
      <Link to="/privacy" className="hover:underline">
        Privacy Policy
      </Link>
    </footer>
  );
}