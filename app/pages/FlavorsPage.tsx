import { Leaves } from "../components/Icons";

const flavors = [
  { n: "01", title: "Frutas & delicadeza", text: "Morango fresco, baunilha e creme de mascarpone.", tag: "Leve e frutado" },
  { n: "02", title: "Chocolate & aconchego", text: "Cacau, ganache e texturas que se encontram.", tag: "Intenso e cremoso" },
  { n: "03", title: "Cítricos & frescor", text: "Limão-siciliano, massa amanteigada e merengue.", tag: "Doce na medida" },
  { n: "04", title: "Pistache & sutileza", text: "Creme aveludado e o crocante das castanhas.", tag: "Delicadamente marcante" },
];

export function FlavorsPage() {
  return (
      <section id="sabores" className="flex flex-col justify-center bg-peach px-6 py-20 md:min-h-svh md:px-20">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.4fr]">
          <div>
            <p className="eyebrow">Nosso repertório</p>
            <h2 className="mt-8 max-w-[8ch] font-serif text-6xl font-light leading-[1.02] md:text-7xl">Sabores que ficam na memória.</h2>
            <p className="mt-8 max-w-sm leading-snug text-muted">
              Entre o frescor das frutas e a intensidade do chocolate, há sempre um novo favorito para descobrir.
            </p>
            <Leaves className="mt-8 h-20 w-24 text-brown" />
          </div>
          <ul className="border-t border-brown/20">
            {flavors.map((f) => (
              <li key={f.n} className="flex gap-4 border-b border-brown/20 py-8 last:border-b-0">
                <span className="pt-2 font-serif text-sm">{f.n}</span>
                <div>
                  <h3 className="font-serif text-4xl">{f.title}</h3>
                  <p className="mt-3 text-sm text-muted">{f.text}</p>
                  <p className="eyebrow mt-2 text-[0.6rem] text-muted">{f.tag}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
  );
}
