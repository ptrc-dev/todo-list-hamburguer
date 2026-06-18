const CARDAPIO = [
  // ─── STEAKS ───────────────────────────────────────────────
  {
    categoria: "🥩 Steaks",
    itens: [
      { id: 1, nome: "Costela", preco: 29.9 },
      { id: 2, nome: "Cupim", preco: 29.9 },
      { id: 3, nome: "Charque", preco: 29.9 },
      { id: 4, nome: "Picanha", preco: 29.9 },
    ],
  },

  // ─── SMASHS ───────────────────────────────────────────────
  {
    categoria: "🍔 Smashs",
    itens: [
      { id: 5, nome: "Smashinho (80g)", preco: 14.9 },
      { id: 6, nome: "Smash Bacon (80g)", preco: 16.9 },
    ],
  },

  // ─── BURGERS ──────────────────────────────────────────────
  {
    categoria: "🍔 Burgers",
    itens: [
      { id: 7, nome: "Bacon Whisky", preco: 27.9 },
      { id: 8, nome: "Cebola Cachaça", preco: 27.9 },
      { id: 9, nome: "Goiaba Ring", preco: 27.9 },
      { id: 10, nome: "Envelopado", preco: 25.9 },
      { id: 11, nome: "Honey Bacon", preco: 25.9 },
      { id: 12, nome: "Geléia Real", preco: 34.9 },
    ],
  },

  // ─── CLÁSSICOS ────────────────────────────────────────────
  {
    categoria: "🍔 Clássicos",
    itens: [
      { id: 13, nome: "Simple Burger", preco: 18.9 },
      { id: 14, nome: "Double Burger", preco: 25.9 },
      { id: 15, nome: "Triple Burger", preco: 32.9 },
    ],
  },

  // ─── PORÇÕES ──────────────────────────────────────────────
  {
    categoria: "🍟 Porções",
    itens: [
      { id: 101, nome: "Onion Ring's", preco: 13.9 },
      { id: 102, nome: "Fritas ", preco: 12.9 },
    ],
  },

  // ─── COMBOS ───────────────────────────────────────────────
  {
    categoria: "🎁 Combos",
    itens: [{ id: 201, nome: "Combo 1 Fritas + 1 Lata", preco: 0.0 }],
  },

  // ─── BEBIDAS ──────────────────────────────────────────────
  {
    categoria: "🥤 Bebidas",
    itens: [
      { id: 301, nome: "Soda Italiana (480ml)", preco: 15.9 },
      { id: 302, nome: "Frutas Vermelhas (400ml)", preco: 15.9 },
      { id: 303, nome: "Água Mineral s/ Gás", preco: 3.9 },
      { id: 304, nome: "Água Mineral c/ Gás", preco: 5.9 },
      { id: 305, nome: "Refri Lata", preco: 7.9 },
    ],
  },

  // ─── MOLHOS ───────────────────────────────────────────────
  {
    categoria: "🫙 Molhos",
    itens: [
      { id: 401, nome: "Molho Verdinha", preco: 5.9 },
      { id: 402, nome: "Molho Alho", preco: 5.9 },
      { id: 403, nome: "Molho Churrasco", preco: 5.9 },
    ],
  },
];

/**
 * Retorna um array simples com todos os produtos
 */
function getProdutos() {
  return CARDAPIO.flatMap((categoria) => categoria.itens);
}

/**
 * Busca um produto pelo ID
 */
function getProduto(id) {
  return getProdutos().find((item) => item.id === id);
}

/**
 * Formata valor em Real
 */
function dinheiro(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
