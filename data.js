/* ==========================================================================
   Bella's Serva's Boutique Store — Dados do catálogo
   -------------------------------------------------------------------------
   Por enquanto os produtos vivem aqui, num array do JavaScript, só para o
   site nascer com um catálogo de exemplo bonito e funcional.
   Na próxima etapa (quando conectarmos o Firebase), o painel administrativo
   vai ler e escrever os produtos direto no banco de dados, e este arquivo
   deixa de ser necessário. Por ora, dá pra editar os produtos abaixo à mão
   se quiser trocar nomes, preços ou textos antes do Firebase entrar em cena.
   ========================================================================== */

const CATEGORIES = ["Vestidos", "Conjuntos", "Blusas", "Saias", "Acessórios"];

const PRODUCTS = [
  {
    id: "p001",
    nome: "Vestido Ilhéus Longo",
    categoria: "Vestidos",
    preco: 289.9,
    precoPromo: null,
    tamanhos: ["P", "M", "G", "GG"],
    cores: ["Rosa Bebê", "Off White"],
    estoque: 12,
    novo: true,
    descricao: "Vestido longo em tecido fluido, manga longa e fenda discreta. Peça leve para o dia a dia com um toque de elegância.",
    imagens: 3
  },
  {
    id: "p002",
    nome: "Conjunto Alfaiataria Serena",
    categoria: "Conjuntos",
    preco: 349.9,
    precoPromo: 299.9,
    tamanhos: ["P", "M", "G"],
    cores: ["Preto", "Bege"],
    estoque: 8,
    novo: false,
    descricao: "Blazer e calça pantalona em alfaiataria, corte reto e modelagem confortável. Ideal para ocasiões formais.",
    imagens: 4
  },
  {
    id: "p003",
    nome: "Blusa Manga Bufante Aurora",
    categoria: "Blusas",
    preco: 139.9,
    precoPromo: null,
    tamanhos: ["P", "M", "G", "GG"],
    cores: ["Branco", "Rosa Bebê", "Dourado"],
    estoque: 20,
    novo: true,
    descricao: "Blusa em viscose leve com manga bufante e gola laço. Combina com saias e calças de cintura alta.",
    imagens: 3
  },
  {
    id: "p004",
    nome: "Saia Midi Plissada Bela",
    categoria: "Saias",
    preco: 179.9,
    precoPromo: 149.9,
    tamanhos: ["P", "M", "G"],
    cores: ["Preto", "Rosa Bebê"],
    estoque: 15,
    novo: false,
    descricao: "Saia midi plissada de cintura alta, caimento leve e comprimento na altura da canela.",
    imagens: 3
  },
  {
    id: "p005",
    nome: "Vestido Envelope Noite",
    categoria: "Vestidos",
    preco: 419.9,
    precoPromo: null,
    tamanhos: ["P", "M", "G"],
    cores: ["Preto", "Dourado"],
    estoque: 6,
    novo: true,
    descricao: "Vestido longo com decote envelope discreto e recorte na cintura. Perfeito para eventos especiais.",
    imagens: 4
  },
  {
    id: "p006",
    nome: "Conjunto Tricô Acolhedor",
    categoria: "Conjuntos",
    preco: 259.9,
    precoPromo: null,
    tamanhos: ["P", "M", "G", "GG"],
    cores: ["Bege", "Off White"],
    estoque: 10,
    novo: false,
    descricao: "Cardigã longo e saia em tricô macio, ideal para dias frescos com muito conforto.",
    imagens: 3
  },
  {
    id: "p007",
    nome: "Lenço de Seda Bella",
    categoria: "Acessórios",
    preco: 79.9,
    precoPromo: 59.9,
    tamanhos: ["Único"],
    cores: ["Rosa Bebê", "Dourado", "Preto"],
    estoque: 25,
    novo: false,
    descricao: "Lenço em seda estampada, versátil para usar no cabelo, pescoço ou como acessório de bolsa.",
    imagens: 2
  },
  {
    id: "p008",
    nome: "Blusa Gola Alta Delicada",
    categoria: "Blusas",
    preco: 129.9,
    precoPromo: null,
    tamanhos: ["P", "M", "G"],
    cores: ["Preto", "Branco"],
    estoque: 18,
    novo: false,
    descricao: "Blusa de gola alta em malha canelada, modelagem justa ao corpo e comprimento modesto.",
    imagens: 3
  }
];

/* Utilitário simples para formatar valores em Real */
function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
