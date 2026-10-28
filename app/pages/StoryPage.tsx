import { Photo } from "../components/Photo";
import { Steps } from "../components/Steps";

export function StoryPage() {
  return (
      <section className="flex flex-col justify-center px-6 py-20 md:min-h-svh md:px-20">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <figure>
            <Photo src="/images/chef.jpg" tone="from-[#e9dcc7] via-[#d8c0a2] to-[#b8956f]" label="Confeiteira finalizando um bolo de morango" className="aspect-[1.12]" />
            <figcaption className="eyebrow mt-3 text-[0.6rem] text-muted">O cuidado aparece em cada camada.</figcaption>
          </figure>
          <div>
            <p className="eyebrow text-[0.65rem]">Da nossa cozinha para a sua mesa</p>
            <h2 className="mt-8 max-w-[11ch] font-serif text-5xl font-light leading-[1.02] md:text-6xl">Tempo, cuidado e uma boa dose de afeto.</h2>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted">
              Na Fiori, a beleza começa no preparo. Massas feitas com calma, recheios equilibrados e acabamentos delicados: cada doce nasce para ser tão gostoso quanto bonito.
            </p>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted">
              Produzimos sob encomenda, em pequenos lotes, para que cada detalhe receba a atenção que merece.
            </p>
            <div className="mt-8 flex items-center gap-6 border-t border-line pt-6">
              <span className="font-serif text-3xl italic">Feito para florescer.</span>
              <span className="eyebrow text-[0.65rem] text-muted">É assim que a gente faz.</span>
            </div>
          </div>
        </div>
    
        <div className="mt-28">
          <Steps />
        </div>
      </section>
  );
}
