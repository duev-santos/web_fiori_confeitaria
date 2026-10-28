const steps = [
  { n: "01", title: "Escolha sua doçura", text: "Explore a galeria e encontre o doce que combina com o seu momento." },
  { n: "02", title: "Converse com a Fiori", text: "No WhatsApp, informe o produto, a quantidade e a data que você tem em mente." },
  { n: "03", title: "Combine os detalhes", text: "Confirmamos disponibilidade, prazo, pagamento e opções de retirada ou entrega." },
];

export function Steps() {
  return (
    <>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="font-serif text-5xl font-light md:text-6xl">Do desejo à primeira fatia.</h2>
        <p className="eyebrow text-[0.65rem]">Simples, próximo, do seu jeito</p>
      </div>
      <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {steps.map((s) => (
          <li key={s.n} className="border-t border-line pt-8">
            <span className="font-serif text-2xl">{s.n}</span>
            <h3 className="mt-6 font-serif text-3xl">{s.title}</h3>
            <p className="mt-4 max-w-xs text-sm leading-snug text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
