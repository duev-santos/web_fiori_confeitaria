import { Button } from "../components/Button";
import { Leaves, Sprig } from "../components/Icons";
import { Photo } from "../components/Photo";

export function HeroPage() {
  return (
      <section id="home" className="grid md:h-[calc(100svh-6rem)] md:grid-cols-[1fr_0.98fr] md:grid-rows-[minmax(0,1fr)_auto]">
        <div className="flex min-h-0 flex-col px-6 py-10 md:pl-24 md:pr-8 md:py-[4vh]">
          <div className="relative my-auto">
            <h1 className="max-w-[9ch] font-serif text-6xl font-light leading-[0.98] md:text-[clamp(3rem,min(7vw,9.5vh),7.2rem)]">
              A vida pede um pouco de doçura.
            </h1>
            <p className="mt-[3vh] max-w-sm text-lg leading-snug text-muted">
              Bolos e doces artesanais que transformam uma pausa em um momento especial.
            </p>
            <div className="mt-[4vh] flex items-end justify-between">
              <Button href="#galeria">Conheça nossas doçuras</Button>
              <Leaves className="mb-2 hidden h-20 w-24 text-coral md:block" />
            </div>
          </div>
        </div>
        <div className="relative min-h-[28rem] md:min-h-0">
          <Photo src="/images/cake_home.jpg" tone="from-[#f0d4c2] via-[#e7bfa9] to-[#c99a82]" label="Fatia de bolo de morango sobre um prato de cerâmica" className="absolute inset-0" />
          {/* <div className="eyebrow absolute bottom-0 left-8 flex items-center gap-6 px-6 py-5 text-[0.65rem]">
            Doçuras para compartilhar <Sprig className="h-5 w-5 text-green" />
          </div> */}
        </div>
        <ul className="eyebrow col-span-full flex flex-wrap items-center justify-between gap-4 px-6 py-6 text-[0.65rem] text-muted md:px-24">
          {["Produção artesanal", "Ingredientes escolhidos", "Feito sob encomenda"].map((t) => (
            <li key={t} className="flex items-center gap-4">
              <Sprig className="h-5 w-5 text-green" /> {t}
            </li>
          ))}
        </ul>
      </section>
  );
}
