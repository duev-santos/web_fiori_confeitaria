import { WHATSAPP } from "./whatsapp";

export function Footer() {
  return (
    <footer className="px-6 pb-8 pt-16 md:px-20">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
        <div>
          <span className="font-serif text-6xl leading-none tracking-tight">fiori</span>
          <p className="mt-3 text-lg text-muted">Pequenas doçuras. Grandes afetos.</p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-2 text-xs text-muted md:pt-6">
          <a href="/#home">Home</a>
          <a href="/#galeria">Galeria</a>
          <a href="/#sabores">Sabores</a>
          <a href={WHATSAPP}>Comprar pelo WhatsApp</a>
        </nav>
      </div>
      <div className="mt-10 flex flex-col justify-between gap-2 border-t border-line pt-6 text-xs text-muted md:flex-row">
        <p>© 2026 Fiori confeitaria • Marca conceitual</p>
        <p>Layout demonstrativo · Imagens, valores e agenda ilustrativos</p>
        <p>Site desenvolvido por Duanny Santos.</p>
      </div>
    </footer>
  );
}
