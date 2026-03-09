const posizioni = [
  "Cuoco / Aiuto-cuoco",
  "Cameriere",
  "Fattorino",
  "Cassiere",
  "Addetto alle pulizie",
];

export default function Lavora() {
  return (
    <section className="bg-neutral-950 text-white min-h-screen py-24 px-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
          Lavora con noi
        </h1>

        <p className="text-neutral-400 text-center mb-16">
          Siamo sempre alla ricerca di persone motivate da inserire nel nostro team.
        </p>

        <div className="space-y-6">
          {posizioni.map((p, i) => (
            <div
              key={i}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-neutral-900 p-6 rounded-2xl"
            >
              <span className="text-lg font-semibold">{p}</span>

              <a
                href="mailto:info@doppiozero.it?subject=Candidatura%20" 
                className="inline-block bg-neutral-800 hover:bg-red-700 px-5 py-2 rounded-xl font-medium"
              >
                Candidati
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center text-neutral-400">
          Oppure invia il tuo CV a{" "}
          <a
            href="mailto:info@doppiozero.it"
            className="text-red-500 hover:underline"
          >
            info@doppiozero.it
          </a>
        </div>

      </div>
    </section>
  );
}