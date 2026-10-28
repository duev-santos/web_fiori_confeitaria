import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "../../components/Button";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { Photo } from "../../components/Photo";
import { CtaPage } from "../../pages/CtaPage";
import { Steps } from "../../components/Steps";
import { whatsappLink } from "../../components/whatsapp";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produtos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product ? { title: `${product.name} | Fiori`, description: product.description } : {};
}

type Params = PageProps<"/produtos/[slug]">["params"];

export default function ProductPage({ params }: PageProps<"/produtos/[slug]">) {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="min-h-svh px-6 py-16 md:px-20" />}>
        <ProductDetails params={params} />
      </Suspense>
    </>
  );
}

async function ProductDetails({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const order = whatsappLink(`Olá, Fiori! Gostaria de encomendar: ${product.name} (${product.info}). Podemos conversar sobre data e disponibilidade?`);

  return (
    <>
      <main className="px-6 py-16 md:px-20">
        <Link href="/#galeria" className="eyebrow text-[0.65rem] text-muted">← Voltar à galeria</Link>
        <div className="mt-8 grid items-center gap-14 md:grid-cols-2">
          <figure>
            <Photo src={product.src} tone={product.tone} label={product.name} className="aspect-[1.12]" />
            <figcaption className="eyebrow mt-3 text-[0.6rem] text-muted">{product.caption}</figcaption>
          </figure>
          <div>
            <p className="eyebrow text-[0.65rem]">{product.info}</p>
            <h1 className="mt-8 max-w-[12ch] font-serif text-5xl font-light leading-[1.02] md:text-6xl">{product.name}</h1>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted">{product.description}</p>
            <p className="eyebrow mt-8 text-[0.65rem]">Ingredientes</p>
            <ul className="mt-3 flex max-w-lg flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
              {product.ingredients.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-line pt-6">
              <span className="font-serif text-3xl">{product.price}</span>
              <Button href={order}>Fazer pedido</Button>
            </div>
            <p className="mt-4 text-xs text-muted">Feito sob encomenda. Confirmamos disponibilidade e prazo pelo WhatsApp.</p>
          </div>
        </div>
        <div className="mt-28">
          <Steps />
        </div>
      </main>
      <CtaPage />
      <Footer />
    </>
  );
}
