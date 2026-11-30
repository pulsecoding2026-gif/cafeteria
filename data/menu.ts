export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image?: string;
  note?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  note: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "cafes",
    title: "Cafés",
    note: "Grão da Serra da Mantiqueira, torra leve, moído na hora.",
    items: [
      {
        id: 1,
        name: "Espresso",
        description: "Dose dupla, crema espessa, final de rapadura.",
        price: 7.9,
        image: "./img/espresso.webp",
      },
      {
        id: 2,
        name: "Cappuccino",
        description: "Espresso, leite vaporizado e espuma, com canela.",
        price: 12.9,
        image: "./img/cappuccino.webp",
      },
      {
        id: 3,
        name: "Latte com caramelo",
        description: "Café suave, leite integral e calda de caramelo feita aqui.",
        price: 14.9,
      },
      {
        id: 9,
        name: "Coado da semana",
        description: "Método coado, servido na jarra. Pergunte o grão de hoje.",
        price: 11.0,
        note: "Só no balcão",
      },
    ],
  },
  {
    id: "doces",
    title: "Doces",
    note: "Feitos aqui, em pequenos lotes, toda manhã.",
    items: [
      {
        id: 4,
        name: "Bolo de banana com canela",
        description: "Fatia generosa, banana caramelizada, massa úmida.",
        price: 11.9,
        image: "./img/bolo-banana.webp",
      },
      {
        id: 5,
        name: "Brownie de chocolate",
        description: "Chocolate 70% cacau, servido morno, com sorvete de creme.",
        price: 13.5,
        image: "./img/brownie.webp",
      },
      {
        id: 6,
        name: "Cheesecake de frutas vermelhas",
        description: "Baunilha e calda artesanal de frutas vermelhas.",
        price: 15.9,
      },
    ],
  },
  {
    id: "salgados",
    title: "Salgados",
    note: "Pão de fermentação natural, assado aqui.",
    items: [
      {
        id: 7,
        name: "Croissant de queijo e presunto",
        description: "Folhado e crocante, gruyère derretido e presunto parma.",
        price: 16.9,
        image: "./img/croissant.webp",
      },
      {
        id: 8,
        name: "Tostex artesanal",
        description: "Pão de fermentação natural, queijo prato, tomate seco e manjericão.",
        price: 18.9,
      },
    ],
  },
];

export const destaques = [
  { name: "Espresso", price: 7.9, image: "./img/espresso.webp", caption: "Dose dupla, torra leve" },
  { name: "Cappuccino", price: 12.9, image: "./img/cappuccino.webp", caption: "Leite vaporizado, canela" },
  { name: "Bolo de banana", price: 11.9, image: "./img/bolo-banana.webp", caption: "Sai do forno de manhã" },
];
