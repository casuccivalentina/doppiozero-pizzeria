const vini = {
  rossi: [
    { nome: "Valpolicella Classico", prezzo: "€" },
    { nome: "Valpolicella ripasso", prezzo: "€" },
    { nome: "Amarone della Valplicella", prezzo: "€" },
  ],
  bianchi: [
    { nome: "Lugana", prezzo: "€" },
    { nome: "Pinot Grigio", prezzo: "€" },
    { nome: "Soave Classico", prezzo: "€" },
  ],
  bollicine: [
    { nome: "Prosecco DOC", prezzo: "€" },
    { nome: "Franciacorta", prezzo: "€" },
  ],
};

function WineCategory({ titolo, items }) {
  return (
    <div>
      <h4 className="text-xl text-white font-semibold mb-4">{titolo}</h4>
      <div className="space-y-3">
        {items.map((vino, i) => (
          <div
            key={i}
            className="flex justify-between bg-neutral-900 p-3 rounded-lg border"
          >
            <span className="text-white">{vino.nome}</span>
            <span className="font-semibold text-red-600">{vino.prezzo}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ViniSection() {
  return (
    <section id="vini" className="bg-neutral-950 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-3xl text-white font-bold mb-10 text-center">
          Carta dei vini
        </h3>

        <div className="grid md:grid-cols-3 gap-10">
          <WineCategory titolo="Vini rossi" items={vini.rossi} />
          <WineCategory titolo="Vini bianchi" items={vini.bianchi} />
          <WineCategory titolo="Bollicine" items={vini.bollicine} />
        </div>
      </div>
    </section>
  );
}