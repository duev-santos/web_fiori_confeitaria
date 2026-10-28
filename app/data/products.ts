export type Product = {
  slug: string;
  name: string;
  src: string;
  info: string;
  price: string;
  tag?: string;
  tone: string;
  description: string;
  ingredients: string[];
  caption: string;
};

export const products: Product[] = [
  {
    slug: "bolo-de-morango-e-baunilha",
    name: "Bolo de morango e baunilha",
    src: "/images/strawberry-vanilla-cake.jpg",
    info: "18 cm • serve até 10 pessoas",
    price: "R$ 168,00",
    tag: "Um clássico Fiori",
    tone: "from-[#f6d9cb] to-[#e8b9a6]",
    description: "Massa leve de baunilha, camadas de creme de mascarpone e morangos frescos, finalizado com chantilly em rosetas.",
    ingredients: ["Baunilha em fava", "Morango fresco", "Creme de mascarpone", "Chantilly", "Manteiga"],
    caption: "Morangos frescos em cada camada.",
  },
  {
    slug: "bolo-de-chocolate-intenso",
    name: "Bolo de chocolate intenso",
    src: "/images/chocolate-cake.jpg",
    info: "18 cm • serve até 10 pessoas",
    price: "R$ 156,00",
    tone: "from-[#d9c3ae] to-[#8a6551]",
    description: "Massa úmida de cacau, recheio e cobertura de ganache cremosa para quem ama chocolate de verdade.",
    ingredients: ["Cacau 70%", "Ganache de chocolate meio amargo", "Manteiga", "Ovos caipiras", "Café coado"],
    caption: "Cacau, ganache e texturas que se encontram.",
  },
  {
    slug: "torta-de-limao-siciliano",
    name: "Torta de limão-siciliano",
    src: "/images/lemon-tart.jpg",
    info: "20 cm • serve até 8 pessoas",
    price: "R$ 98,00",
    tone: "from-[#f3e2c4] to-[#e2b98f]",
    description: "Massa amanteigada e crocante, creme cítrico de limão-siciliano e merengue maçaricado.",
    ingredients: ["Limão-siciliano", "Massa sablée", "Manteiga", "Merengue italiano", "Açúcar"],
    caption: "Doce na medida, fresca até a última fatia.",
  },
  {
    slug: "tartelete-de-pistache",
    name: "Tartelete de pistache",
    src: "/images/pistachio-tartlet.jpg",
    info: "Individual • 1 unidade",
    price: "R$ 26,00",
    tone: "from-[#e6dcc0] to-[#b9b585]",
    description: "Base crocante, creme aveludado de pistache e cobertura de castanhas picadas.",
    ingredients: ["Pasta de pistache", "Massa sablée", "Creme de baunilha", "Pistache picado", "Manteiga"],
    caption: "Delicadamente marcante.",
  },
  {
    slug: "caixa-de-brownies",
    name: "Caixa de brownies",
    src: "/images/brownies-box.jpg",
    info: "Para presentear • 4 unidades",
    price: "R$ 48,00",
    tone: "from-[#e8d6c3] to-[#a98467]",
    description: "Brownies densos e macios, com casquinha brilhante, embalados em caixa para presentear.",
    ingredients: ["Chocolate meio amargo", "Cacau", "Manteiga", "Ovos caipiras", "Sal marinho"],
    caption: "Feitos para presentear.",
  },
  {
    slug: "bolo-de-cenoura",
    name: "Bolo de cenoura",
    src: "/images/carrot-cake.jpg",
    info: "18 cm • serve até 8 pessoas",
    price: "R$ 88,00",
    tone: "from-[#f2d7c0] to-[#d9a273]",
    description: "Massa fofinha de cenoura com raspas de laranja, coberta com calda de chocolate brilhante.",
    ingredients: ["Cenoura fresca", "Raspas de laranja", "Chocolate ao leite", "Óleo de girassol", "Ovos caipiras"],
    caption: "O clássico de família, do jeito Fiori.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
