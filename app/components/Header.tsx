import { Arrow } from "./Icons";
import { WHATSAPP } from "./whatsapp";

export function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-line px-6 md:h-24 md:px-24">
      <div className="flex flex-col gap-2">
        <a href="/#home" className="flex items-end gap-3">
          <span className="font-serif text-5xl leading-none tracking-tight">fiori</span>
          <span className="eyebrow mb-1 hidden w-24 text-[0.6rem] leading-snug text-muted sm:block">Confeitaria artesanal</span>
        </a>
        <p className="eyebrow hidden text-[0.65rem] md:block">Feito à mão. Para sentir.</p>
      </div>
      <nav className="flex items-center gap-6 text-sm font-medium md:gap-12">
        <a href="/#home" className="hidden sm:inline">Home</a>
        <a href="/#galeria" className="hidden sm:inline">Galeria</a>
        <a href="/#sabores" className="hidden sm:inline">Sabores</a>
        <a href={WHATSAPP} className="inline-flex items-center gap-4 rounded-full bg-green px-7 py-3.5 text-cream">
          Comprar <Arrow />
        </a>
      </nav>
    </header>
  );
}
