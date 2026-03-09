import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Prenotazione() {
  const [form, setForm] = useState({
    nome: "",
    telefono: "",
    persone: "",
    data: "",
    ora: "",
    note: "",
  });

  const [consenso, setConsenso] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    if (!consenso) {
      alert("Devi accettare la privacy.");
      return;
    }

    emailjs.send(
      "service_9fk6pln",
      "template_mf5yp2h",
      form,
      "XTqz2vL7H-45YjHod"
    );

    alert("Prenotazione inviata!");

    setForm({
      nome: "",
      telefono: "",
      persone: "",
      data: "",
      ora: "",
      note: "",
    });

    setConsenso(false);
  };

  return (
    <section className="py-20 bg-neutral-950 text-white">
      <div className="max-w-2xl mx-auto px-6">
        <h3 className="text-3xl font-bold mb-4 text-center">
          Prenota un tavolo
        </h3>
        <h4 className="mb-10 text-center">
          Compila il modulo e ti contatteremo al più presto per confermare o
          modificare la tua prenotazione.
        </h4>

        <form
          onSubmit={sendEmail}
          className="space-y-4 bg-neutral-900 p-8 rounded-2xl"
        >
          <input
            name="nome"
            placeholder="Nome"
            value={form.nome}
            onChange={handleChange}
            required
            className="w-full p-3 bg-neutral-800 rounded-lg"
          />

          <input
            name="telefono"
            placeholder="Telefono"
            value={form.telefono}
            onChange={handleChange}
            required
            className="w-full p-3 bg-neutral-800 rounded-lg"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              name="persone"
              type="number"
              placeholder="Persone"
              value={form.persone}
              onChange={handleChange}
              required
              className="p-3 bg-neutral-800 rounded-lg"
            />

            <input
              name="data"
              type="date"
              value={form.data}
              onChange={handleChange}
              required
              className="p-3 bg-neutral-800 rounded-lg"
            />
          </div>

        <input
            name="ora"
            type="time"
            value={form.ora}
            onChange={handleChange}
            required
            className="w-full p-2 md:p-3 bg-neutral-800 rounded-lg appearance-none"
          />

          <textarea
            name="note"
            placeholder="Note"
            value={form.note}
            onChange={handleChange}
            className="w-full p-3 bg-neutral-800 rounded-lg appearance-none"
          />

          {/* CONSENSO PRIVACY */}
          <label className="flex items-start gap-2 text-sm text-neutral-300">
            <input
              type="checkbox"
              checked={consenso}
              onChange={(e) => setConsenso(e.target.checked)}
              required
              className="mt-1"
            />
            <span>
              Acconsento al trattamento dei dati personali per la gestione
              della prenotazione secondo la{" "}
              <a href="/privacy" className="underline">
                Privacy Policy
              </a>
            </span>
          </label>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 p-3 rounded-xl font-semibold"
          >
            Prenota tavolo
          </button>
        </form>
      </div>
    </section>
  );
}