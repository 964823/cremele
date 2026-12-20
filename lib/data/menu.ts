export type CategoryId =
  | "mais-pedidos"
  | "massas"
  | "combos"
  | "bebidas"
  | "sobremesas"
  | "acompanhamentos";

export interface MenuCategory {
  id: CategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  categories: CategoryId[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: "mais-pedidos", label: "Mais pedidos" },
  { id: "massas", label: "Massas" },
  { id: "combos", label: "Combos" },
  { id: "bebidas", label: "Bebidas" },
  { id: "sobremesas", label: "Sobremesas" },
  { id: "acompanhamentos", label: "Acompanhamentos" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "penne-4-queijos",
    name: "Penne 4 Queijos",
    description:
      "Penne ao molho quatro queijos, parmesão e ervas frescas.",
    price: 34.9,
    image: "/images/penne-4-queijos.jpg",
    badge: "MAIS PEDIDO",
    categories: ["mais-pedidos", "massas"],
  },
  {
    id: "lasanha-cremosa",
    name: "Lasanha Cremosa",
    description: "Camadas de massa, molho branco e queijo gratinado.",
    price: 39.9,
    image: "/images/lasanha-cremosa.jpg",
    badge: "MAIS PEDIDO",
    categories: ["mais-pedidos", "massas"],
  },
  {
    id: "fettuccine-cremele",
    name: "Fettuccine Cremelê",
    description: "Massa artesanal envolvida em molho cremoso especial.",
    price: 36.9,
    image: "/images/fettuccine-cremele.jpg",
    badge: "MAIS PEDIDO",
    categories: ["mais-pedidos", "massas"],
  },
  {
    id: "combo-dupla-cremosa",
    name: "Combo Dupla Cremosa",
    description:
      "Dois pratos à sua escolha (Penne ou Fettuccine) + 2 refrigerantes.",
    price: 74.9,
    image: "/images/fettuccine-cremele.jpg",
    badge: "COMBO",
    categories: ["combos"],
  },
  {
    id: "combo-lasanha-familia",
    name: "Combo Lasanha da Casa",
    description:
      "Lasanha Cremosa individual + pão de alho artesanal + bebida gelada.",
    price: 52.9,
    image: "/images/lasanha-cremosa.jpg",
    badge: "COMBO",
    categories: ["combos"],
  },
  {
    id: "pao-alho-parmesao",
    name: "Pão de Alho & Parmesão",
    description:
      "Fatias crocantes assadas na manteiga de ervas com parmesão.",
    price: 14.9,
    image: "/images/penne-4-queijos.jpg",
    badge: "ENTRADA",
    categories: ["acompanhamentos"],
  },
  {
    id: "soda-italiana-limao",
    name: "Soda Italiana Siciliana",
    description:
      "Refrescante soda artesanal com limão siciliano e hortelã fresca.",
    price: 11.9,
    image: "/images/fettuccine-cremele.jpg",
    badge: "GELADA",
    categories: ["bebidas"],
  },
  {
    id: "tiramisu-da-casa",
    name: "Tiramisù Cremoso",
    description:
      "Creme mascarpone aerado, biscoito embebido no café e cacau.",
    price: 19.9,
    image: "/images/lasanha-cremosa.jpg",
    badge: "DOCE",
    categories: ["sobremesas"],
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
