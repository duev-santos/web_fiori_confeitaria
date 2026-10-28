import { Arrow, Chat, Leaves } from "../components/Icons";
import { WHATSAPP } from "../components/whatsapp";

export function CtaPage() {
  return (
    <section className="bg-green px-6 py-16 text-cream md:px-20">
      <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-12">
          <Leaves className="hidden h-24 w-28 shrink-0 md:block" />
          <div>
            <p className="eyebrow text-[0.65rem]">Vamos adoçar o seu dia?</p>
            <h2 className="mt-5 max-w-[16ch] font-serif text-5xl font-light leading-[1.05] md:text-6xl">Seu próximo momento especial começa aqui.</h2>
          </div>
        </div>
        <div className="max-w-[17rem]">
          <a href={WHATSAPP} className="inline-flex items-center gap-5 rounded-full bg-cream px-8 py-4 text-sm font-semibold text-green transition-opacity hover:opacity-90">
            <Chat className="h-5 w-5" /> Comprar pelo WhatsApp <Arrow />
          </a>
          <p className="mt-4 text-xs leading-snug text-cream/80">Conte sua ideia. A gente ajuda você a escolher e combina todos os detalhes da encomenda.</p>
        </div>
      </div>
    </section>
  );
}
