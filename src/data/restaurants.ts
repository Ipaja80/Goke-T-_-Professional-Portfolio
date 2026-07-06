export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  popular?: boolean;
};

export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  emoji: string;
  rating: number;
  reviews: number;
  deliveryMinutes: number;
  deliveryFee: number;
  tags: string[];
  description: string;
  dishes: Dish[];
};

export const CUISINES = [
  { id: 'nigerian', label: 'Nigerian', emoji: '🍛' },
  { id: 'italian', label: 'Italian', emoji: '🍝' },
  { id: 'japanese', label: 'Japanese', emoji: '🍣' },
  { id: 'mexican', label: 'Mexican', emoji: '🌮' },
  { id: 'indian', label: 'Indian', emoji: '🍢' },
  { id: 'thai', label: 'Thai', emoji: '🍜' },
  { id: 'lebanese', label: 'Lebanese', emoji: '🥙' },
  { id: 'ethiopian', label: 'Ethiopian', emoji: '🫓' },
] as const;

export type CuisineId = (typeof CUISINES)[number]['id'];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'lagos-jollof-kitchen',
    name: 'Lagos Jollof Kitchen',
    cuisine: 'nigerian',
    emoji: '🍛',
    rating: 4.8,
    reviews: 1243,
    deliveryMinutes: 25,
    deliveryFee: 1.99,
    tags: ['Jollof', 'Suya', 'Party classics'],
    description:
      'Smoky party jollof, peppered suya and honest home cooking straight from Lagos mainland.',
    dishes: [
      {
        id: 'party-jollof',
        name: 'Smoky Party Jollof',
        description: 'Long-grain rice cooked over firewood flavour with fried plantain.',
        price: 11.5,
        emoji: '🍚',
        popular: true,
      },
      {
        id: 'beef-suya',
        name: 'Beef Suya Skewers',
        description: 'Char-grilled skewers dusted with yaji spice, onions and tomatoes.',
        price: 9.0,
        emoji: '🍢',
        popular: true,
      },
      {
        id: 'egusi-pounded-yam',
        name: 'Egusi & Pounded Yam',
        description: 'Melon-seed soup with spinach, assorted meat and soft pounded yam.',
        price: 13.0,
        emoji: '🥘',
      },
      {
        id: 'puff-puff',
        name: 'Puff Puff (6 pcs)',
        description: 'Golden, pillowy fried dough balls dusted with sugar.',
        price: 4.5,
        emoji: '🍩',
      },
    ],
  },
  {
    id: 'nonna-lucia',
    name: "Nonna Lucia's Trattoria",
    cuisine: 'italian',
    emoji: '🍝',
    rating: 4.7,
    reviews: 987,
    deliveryMinutes: 30,
    deliveryFee: 2.49,
    tags: ['Fresh pasta', 'Wood-fired pizza'],
    description:
      'Hand-rolled pasta and blistered Neapolitan pizza from a family recipe book older than the oven.',
    dishes: [
      {
        id: 'tagliatelle-ragu',
        name: 'Tagliatelle al Ragù',
        description: 'Slow-braised beef and pork ragù over fresh egg tagliatelle.',
        price: 14.0,
        emoji: '🍝',
        popular: true,
      },
      {
        id: 'margherita',
        name: 'Pizza Margherita',
        description: 'San Marzano tomatoes, fior di latte, basil, wood-fired crust.',
        price: 12.0,
        emoji: '🍕',
        popular: true,
      },
      {
        id: 'burrata',
        name: 'Burrata & Heirloom Tomatoes',
        description: 'Creamy burrata, basil oil, aged balsamic, grilled sourdough.',
        price: 9.5,
        emoji: '🥗',
      },
      {
        id: 'tiramisu',
        name: 'Tiramisù della Casa',
        description: 'Espresso-soaked savoiardi with mascarpone cream.',
        price: 6.5,
        emoji: '🍰',
      },
    ],
  },
  {
    id: 'sakura-omakase',
    name: 'Sakura Omakase Express',
    cuisine: 'japanese',
    emoji: '🍣',
    rating: 4.9,
    reviews: 1568,
    deliveryMinutes: 35,
    deliveryFee: 3.49,
    tags: ['Sushi', 'Ramen', 'Chef selection'],
    description:
      'Daily-market sushi and rich tonkotsu ramen, boxed the way the chef would eat it himself.',
    dishes: [
      {
        id: 'omakase-12',
        name: 'Omakase Box (12 pcs)',
        description: "Chef's daily selection of nigiri and maki with miso soup.",
        price: 22.0,
        emoji: '🍣',
        popular: true,
      },
      {
        id: 'tonkotsu-ramen',
        name: 'Tonkotsu Ramen',
        description: '18-hour pork broth, chashu, ajitama egg, fresh noodles.',
        price: 13.5,
        emoji: '🍜',
        popular: true,
      },
      {
        id: 'gyoza',
        name: 'Pork Gyoza (6 pcs)',
        description: 'Pan-seared dumplings with citrus-soy dipping sauce.',
        price: 7.0,
        emoji: '🥟',
      },
      {
        id: 'matcha-cheesecake',
        name: 'Matcha Cheesecake',
        description: 'Baked cheesecake with ceremonial-grade matcha.',
        price: 6.0,
        emoji: '🍵',
      },
    ],
  },
  {
    id: 'casa-frida',
    name: 'Casa Frida Taquería',
    cuisine: 'mexican',
    emoji: '🌮',
    rating: 4.6,
    reviews: 812,
    deliveryMinutes: 20,
    deliveryFee: 1.49,
    tags: ['Street tacos', 'Fresh salsas'],
    description:
      'Corn tortillas pressed to order, al pastor off the trompo and salsas made every morning.',
    dishes: [
      {
        id: 'al-pastor',
        name: 'Tacos al Pastor (3)',
        description: 'Marinated pork, pineapple, cilantro and onion on corn tortillas.',
        price: 10.0,
        emoji: '🌮',
        popular: true,
      },
      {
        id: 'birria-quesatacos',
        name: 'Birria Quesatacos',
        description: 'Crispy cheese-crusted tacos with rich consommé for dipping.',
        price: 12.5,
        emoji: '🫕',
        popular: true,
      },
      {
        id: 'elote',
        name: 'Elote Callejero',
        description: 'Grilled corn, crema, cotija cheese, chile-lime dust.',
        price: 5.5,
        emoji: '🌽',
      },
      {
        id: 'horchata',
        name: 'Horchata Fresca',
        description: 'House-made rice and cinnamon agua fresca.',
        price: 3.5,
        emoji: '🥤',
      },
    ],
  },
  {
    id: 'punjab-tandoor',
    name: 'Punjab Tandoor House',
    cuisine: 'indian',
    emoji: '🍢',
    rating: 4.7,
    reviews: 1104,
    deliveryMinutes: 30,
    deliveryFee: 1.99,
    tags: ['Tandoori', 'Curries', 'Fresh naan'],
    description:
      'Clay-oven tandoori, slow-simmered curries and naan that arrives still puffed from the oven.',
    dishes: [
      {
        id: 'butter-chicken',
        name: 'Butter Chicken',
        description: 'Tandoori chicken in a silky tomato-fenugreek makhani sauce.',
        price: 13.0,
        emoji: '🍛',
        popular: true,
      },
      {
        id: 'lamb-biryani',
        name: 'Lamb Biryani',
        description: 'Saffron basmati layered with spiced lamb, raita on the side.',
        price: 14.5,
        emoji: '🍚',
        popular: true,
      },
      {
        id: 'garlic-naan',
        name: 'Garlic Butter Naan',
        description: 'Blistered naan brushed with garlic butter and coriander.',
        price: 3.5,
        emoji: '🫓',
      },
      {
        id: 'mango-lassi',
        name: 'Mango Lassi',
        description: 'Alphonso mango blended with yogurt and cardamom.',
        price: 4.0,
        emoji: '🥭',
      },
    ],
  },
  {
    id: 'bangkok-soi-9',
    name: 'Bangkok Soi 9',
    cuisine: 'thai',
    emoji: '🍜',
    rating: 4.6,
    reviews: 743,
    deliveryMinutes: 25,
    deliveryFee: 2.49,
    tags: ['Wok-fired', 'Street food'],
    description:
      'Wok-fired street classics with the char, chilli and lime balance of a Bangkok night market.',
    dishes: [
      {
        id: 'pad-thai',
        name: 'Pad Thai Goong',
        description: 'Rice noodles, prawns, tamarind, peanuts, bean sprouts.',
        price: 12.0,
        emoji: '🍤',
        popular: true,
      },
      {
        id: 'green-curry',
        name: 'Gaeng Keow Wan',
        description: 'Green curry with chicken, Thai basil and jasmine rice.',
        price: 12.5,
        emoji: '🍛',
      },
      {
        id: 'som-tam',
        name: 'Som Tam Salad',
        description: 'Green papaya pounded with chilli, lime and peanuts.',
        price: 8.0,
        emoji: '🥗',
      },
      {
        id: 'mango-sticky-rice',
        name: 'Mango Sticky Rice',
        description: 'Sweet coconut sticky rice with ripe mango.',
        price: 6.5,
        emoji: '🥭',
        popular: true,
      },
    ],
  },
  {
    id: 'beirut-nights',
    name: 'Beirut Nights Mezza',
    cuisine: 'lebanese',
    emoji: '🥙',
    rating: 4.8,
    reviews: 651,
    deliveryMinutes: 30,
    deliveryFee: 2.99,
    tags: ['Mezza', 'Charcoal grill'],
    description:
      'Generous mezza spreads and charcoal-grilled skewers made for sharing (or not).',
    dishes: [
      {
        id: 'mixed-grill',
        name: 'Charcoal Mixed Grill',
        description: 'Shish taouk, kafta and lamb kebab with garlic toum.',
        price: 16.0,
        emoji: '🍢',
        popular: true,
      },
      {
        id: 'mezza-platter',
        name: 'Mezza Platter',
        description: 'Hummus, moutabal, tabbouleh, falafel and warm pita.',
        price: 13.0,
        emoji: '🧆',
        popular: true,
      },
      {
        id: 'chicken-shawarma',
        name: 'Chicken Shawarma Wrap',
        description: 'Marinated chicken, pickles, garlic sauce, toasted wrap.',
        price: 9.0,
        emoji: '🌯',
      },
      {
        id: 'baklava',
        name: 'Pistachio Baklava (4 pcs)',
        description: 'Crisp filo layers with pistachio and orange-blossom syrup.',
        price: 5.5,
        emoji: '🍯',
      },
    ],
  },
  {
    id: 'addis-red-sea',
    name: 'Addis Red Sea',
    cuisine: 'ethiopian',
    emoji: '🫓',
    rating: 4.7,
    reviews: 428,
    deliveryMinutes: 35,
    deliveryFee: 2.99,
    tags: ['Injera', 'Vegan friendly'],
    description:
      'Slow-stewed wots served on fresh injera — eat with your hands, share with your people.',
    dishes: [
      {
        id: 'doro-wot',
        name: 'Doro Wot',
        description: 'Berbere-spiced chicken stew with a hard-boiled egg on injera.',
        price: 14.0,
        emoji: '🍗',
        popular: true,
      },
      {
        id: 'veggie-combo',
        name: 'Vegetarian Combo',
        description: 'Misir wot, gomen, shiro and atkilt on a full injera spread.',
        price: 12.5,
        emoji: '🥬',
        popular: true,
      },
      {
        id: 'tibs',
        name: 'Beef Tibs',
        description: 'Sautéed beef with rosemary, jalapeño and awaze.',
        price: 13.5,
        emoji: '🥩',
      },
      {
        id: 'ethiopian-coffee',
        name: 'Ethiopian Coffee',
        description: 'Freshly roasted Yirgacheffe, brewed jebena style.',
        price: 3.5,
        emoji: '☕',
      },
    ],
  },
];

export function getRestaurant(id: string): Restaurant | undefined {
  return RESTAURANTS.find((r) => r.id === id);
}

export function cuisineLabel(id: string): string {
  return CUISINES.find((c) => c.id === id)?.label ?? id;
}

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}
