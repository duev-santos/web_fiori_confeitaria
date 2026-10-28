import Link from "next/link";
import { Arrow } from "../components/Icons";
import { Photo } from "../components/Photo";
import { products } from "../data/products";

export function GalleryPage() {
  return (
      <section id="galeria" className="flex flex-col justify-center px-6 py-20 md:min-h-svh md:px-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Galeria de doçuras</p>
            <h2 className="mt-5 font-serif text-5xl font-light md:text-6xl">Escolha o seu momento.</h2>
          </div>
          <div className="max-w-[17rem] text-muted">
            <p className="leading-snug">Para celebrar, presentear ou só porque deu vontade.</p>
            <p className="mt-2 text-xs">Explore as fotos para conhecer cada doce.</p>
          </div>
        </div>
        <div className="mt-14 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article key={p.slug}>
              <Link href={`/produtos/${p.slug}`} aria-label={`Ver detalhes: ${p.name}`} className="block">
                <Photo src={p.src} tone={p.tone} label={p.name} className="aspect-[1.13]">
                  {p.tag && <span className="eyebrow absolute left-5 top-5 bg-cream px-3 py-2 text-[0.6rem]">{p.tag}</span>}
                </Photo>
              </Link>
              <h3 className="mt-6 font-serif text-2xl">{p.name}</h3>
              <div className="mt-2 flex items-baseline justify-between text-xs text-muted">
                <span>{p.info}</span>
                <span className="text-sm font-semibold text-green">{p.price}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-14 text-center text-xs text-muted">
          Cada criação é feita sob encomenda. Consulte a disponibilidade e os prazos pelo WhatsApp.
        </p>
      </section>
  );
}
