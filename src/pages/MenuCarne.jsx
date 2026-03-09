import { carneMenu } from "../data/carne";
import antipastiImg from "../assets/antipasti.jpeg";
import secondiImg from "../assets/carne.jpeg";

function List({ items }) {
  return (
    <div className="space-y-4">
      {items.map((i, idx) => (
        <div key={idx} className="flex justify-between gap-6">
          <div>
            <p className="text-white font-semibold tracking-wide">
              {i.name.toUpperCase()}
            </p>
            {i.desc && (
              <p className="text-neutral-400 text-sm">
                {i.desc}
              </p>
            )}
          </div>
          <span className="text-white font-semibold">
            {i.price}
          </span>
        </div>
      ))}
    </div>
  );
}

function Section({ title, items }) {
  return (
    <div className="space-y-6">
      <h3 className="text-neutral-300 tracking-[0.3em]">
        {title}
      </h3>
      <List items={items} />
    </div>
  );
}

export default function MenuCarne() {
  return (
    <section className="bg-neutral-950 py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* ANTIPASTI CONTORNI INSALATE */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* TESTO */}
          <div className="space-y-14">
            <Section title="ANTIPASTI" items={carneMenu.antipasti} />
            <Section title="CONTORNI" items={carneMenu.contorni} />
            <Section title="INSALATONE" items={carneMenu.insalatone} />
          </div>

          {/* IMMAGINI */}
          <div className="space-y-10">
            <img
              src={antipastiImg}
              alt="Antipasti"
              className="rounded-2xl"
            />
          </div>
        </div>

        {/* SECONDI */}
        <div className="space-y-10">
          <h3 className="text-neutral-300 tracking-[0.3em]">
            SECONDI
          </h3>

          <List items={carneMenu.secondi} />
        </div>

        {/* PORZIONI */}
       <div className="space-y-6">
      <h3 className="text-neutral-300 tracking-[0.3em]">
        PORZIONI
       </h3>

      <List items={carneMenu.porzioni} />
      </div>

      <img
            src={secondiImg}
            alt="Carne"
            className="rounded-2xl w-full"
          />
          
      </div>
    </section>
  );
}