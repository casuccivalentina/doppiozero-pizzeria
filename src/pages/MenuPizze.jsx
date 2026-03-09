import { pizzas } from "../data/pizzas";
import classicheBg from "../assets/MenuPizza.jpeg";
import specialiBg from "../assets/Menuesclusive.jpg";

function PizzaList({ items }) {
  return (
    <div className="space-y-4">
      {items.map((p, i) => (
        <div key={i} className="flex justify-between gap-6">
          <div>
            <p className="text-white font-semibold tracking-wide">
              {p.name.toUpperCase()}
            </p>
            <p className="text-neutral-300 text-sm">
              {p.desc}
            </p>
          </div>

          <span className="text-white font-semibold">
            {p.price}
          </span>
        </div>
      ))}
    </div>
  );
}

function MenuColumn({ title, children, bg }) {
  return (
    <div className="relative overflow-hidden rounded-2xl">
      {/* sfondo */}
      <img
        src={bg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* contenuto */}
      <div className="relative p-10 space-y-10">
        {children}
      </div>
    </div>
  );
}

export default function MenuSection() {
  return (
    <section id="menu" className="bg-neutral-950 py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">
        
        {/* CLASSICHE */}
        <MenuColumn bg={classicheBg}>
          <div>
            <h3 className="text-neutral-300 tracking-[0.3em] mb-8">
              LE CLASSICHE
            </h3>
            <PizzaList items={pizzas.classiche} />
          </div>
        </MenuColumn>

        {/* NOSTRE + ESCLUSIVE */}
        <MenuColumn bg={specialiBg}>
          <div>
            <h3 className="text-neutral-300 tracking-[0.3em] mb-8">
              LE NOSTRE PIZZE
            </h3>
            <PizzaList items={pizzas.nostre} />
          </div>

          <div>
            <h3 className="text-neutral-300 tracking-[0.3em] mb-8">
              LE ESCLUSIVE
            </h3>
            <PizzaList items={pizzas.esclusive} />
          </div>
        </MenuColumn>

      </div>
    </section>
  );
}