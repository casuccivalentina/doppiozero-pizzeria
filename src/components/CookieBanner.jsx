import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieChoice");
    if (!consent) setShow(true);
  }, []);

  const accept = () => {
    localStorage.setItem("cookieChoice", "accepted");
    setShow(false);
  };

  const reject = () => {
    localStorage.setItem("cookieChoice", "rejected");
    setShow(false);
  };

  if (!show) return null;

  return (
    <>
      {/* OVERLAY BLOCCANTE */}
      <div className="fixed inset-0 bg-black/60 z-[998]" />

      {/* BANNER */}
      <div className="fixed bottom-0 left-0 right-0 z-[999] p-4">
        <div className="max-w-4xl mx-auto bg-neutral-900 border border-white/10 rounded-2xl p-6 shadow-2xl">
          
          <p className="text-sm text-neutral-200 mb-4">
            Utilizziamo cookie tecnici per il corretto funzionamento del sito.
            Puoi accettare o rifiutare. Leggi la{" "}
            <Link to="/privacy" className="underline">
              Privacy Policy
            </Link>.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-end">
            <button
              onClick={reject}
              className="px-5 py-2 rounded-lg border border-white/30 text-white hover:bg-white/10"
            >
              Rifiuta
            </button>

            <button
              onClick={accept}
              className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold"
            >
              Accetta
            </button>
          </div>
        </div>
      </div>
    </>
  );
}