export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  emoji: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'cafes',
    title: 'Cafés & Bebidas',
    items: [
      {
        id: 1,
        name: 'Espresso Clássico',
        description: 'Dose encorpada de café especial, extraída com pressão ideal para um sabor intenso e marcante.',
        price: 7.9,
        emoji: '☕',
      },
      {
        id: 2,
        name: 'Cappuccino Artesanal',
        description: 'Espresso cremoso coberto com leite vaporizado e espuma aveludada, polvilhado com canela.',
        price: 12.9,
        emoji: '🍵',
      },
      {
        id: 3,
        name: 'Latte com Caramelo',
        description: 'Café suave com leite integral vaporizado e calda de caramelo artesanal. Macio e adocicado.',
        price: 14.9,
        emoji: '🥛',
      },
    ],
  },
  {
    id: 'doces',
    title: 'Doces & Bolos',
    items: [
      {
        id: 4,
        name: 'Bolo de Banana com Canela',
        description: 'Fatia generosa de bolo caseiro úmido, com banana caramelizada e toque aromático de canela.',
        price: 11.9,
        emoji: '🍌',
      },
      {
        id: 5,
        name: 'Brownie de Chocolate',
        description: 'Brownie denso e fudgy feito com chocolate 70% cacau, servido morno com sorvete de creme.',
        price: 13.5,
        emoji: '🍫',
      },
      {
        id: 6,
        name: 'Cheesecake de Frutas Vermelhas',
        description: 'Cheesecake cremoso de baunilha com cobertura de calda artesanal de frutas vermelhas frescas.',
        price: 15.9,
        emoji: '🍓',
      },
    ],
  },
  {
    id: 'salgados',
    title: 'Salgados & Lanches',
    items: [
      {
        id: 7,
        name: 'Croissant de Queijo e Presunto',
        description: 'Croissant folhado e crocante recheado com queijo gruyère derretido e presunto de parma.',
        price: 16.9,
        emoji: '🥐',
      },
      {
        id: 8,
        name: 'Tostex Artesanal',
        description: 'Pão de fermentação natural tostado com queijo prato, tomate seco e manjericão fresco.',
        price: 18.9,
        emoji: '🥪',
      },
    ],
  },
];
