export default function Features() {
  const items = [
    {
      title: "Pizze a lunga lievitazione",
      text: "Alta digeribilità e lievitazione naturale.",
    },
    {
      title: "Carne alla griglia",
      text: "Carne di alta qualità, preparata con cura.",
    },
    {
      title: "Vini selezionati",
      text: "Vini locali e nazionali per accompagnare ogni piatto.",
    },
  ];

  return (
    <section className="py-16 bg-black">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {items.map((f, i) => (
          <div
            key={i}
            className=" bg-neutral p-8 rounded-2xl shadow-sm border text-center"
          >
            <h4 className=" text-white font-semibold text-lg mb-2">{f.title}</h4>
            <p className="text-white">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}