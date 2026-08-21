/**
 * FLAMES FOOD ET AL — MENU
 * ---------------------------------------------------------------
 * Every item, name and price is transcribed verbatim from the
 * client's menu document. Do not invent items or adjust prices.
 * Prices are stored in naira as plain numbers.
 * ---------------------------------------------------------------
 */

export interface MenuVariant {
  /** e.g. "Medium" | "Large" */
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  /** Base price. For items with variants this is the lowest price. */
  price: number;
  /** Size options, where the client's menu lists more than one price. */
  variants?: MenuVariant[];
  /** Suffix shown next to the price, e.g. "per portion". */
  unit?: string;
  category: CategoryId;
  /** Photo at /public/images/menu/<file>. */
  image?: string;
  /** Bottled drinks are shot on white, so they're contained rather than cropped. */
  fit?: "cover" | "contain";
  /** Comes in its own container, so it doesn't count towards takeaway packs. */
  packed?: boolean;
  featured?: boolean;
  tags?: string[];
}

export type CategoryId =
  | "mega-combos"
  | "main-meals"
  | "proteins"
  | "sides"
  | "soups-swallows"
  | "sandwiches-salads"
  | "drinks";

export interface MenuCategory {
  id: CategoryId;
  name: string;
  blurb: string;
}

export const categories: MenuCategory[] = [
  {
    id: "mega-combos",
    name: "Mega Combos",
    blurb: "Fully loaded boxes built for serious appetites — and for sharing.",
  },
  {
    id: "main-meals",
    name: "Main Meals",
    blurb: "The heart of the kitchen. Smoky, generous, priced per portion.",
  },
  {
    id: "proteins",
    name: "Proteins",
    blurb: "Grilled, peppered and fried to order.",
  },
  {
    id: "sides",
    name: "Sides",
    blurb: "The small plates that finish the plate.",
  },
  {
    id: "soups-swallows",
    name: "Soups & Swallows",
    blurb: "Native soups simmered slow, with swallow made fresh.",
  },
  {
    id: "sandwiches-salads",
    name: "Sandwiches & Salads",
    blurb: "Lighter, crisper, still unmistakably Flames.",
  },
  {
    id: "drinks",
    name: "Drinks",
    blurb: "Chilled soft drinks, juices and our house zobo.",
  },
];

export const menu: MenuItem[] = [
  /* ------------------------------- MEGA COMBOS ------------------------------ */
  {
    id: "jollof-feast-box",
    name: "The Jollof Feast Box",
    description:
      "Three full portions of rich, flavourful smoky jollof rice served with tender beef, sweet fried plantain (4 pieces), one boiled egg, and a refreshing drink of your choice — a fully loaded combo built for satisfaction.",
    price: 5500,
    category: "mega-combos",
    featured: true,
    tags: ["Serves 3", "Signature"],
    image: "/images/menu/jollof-feast-box.jpg",
    packed: true,
  },
  {
    id: "spaghetti-boost-combo",
    name: "The Spaghetti Boost Combo",
    description:
      "Three full portions of flavour-packed jollof spaghetti served with sweet fried plantain (4 pieces), a boiled egg, tender beef, and a refreshing drink to complete the experience.",
    price: 5300,
    category: "mega-combos",
    featured: true,
    tags: ["Serves 3"],
    image: "/images/menu/spaghetti-boost-combo.jpg",
    packed: true,
  },
  {
    id: "sumptuous-ewa-agoyin",
    name: "Sumptuous Ewa-Agoyin",
    description:
      "Two full portions of tantalizing Ewa-Agoyin beans, alongside one serving of fried plantain, one eja kika and one ponmo.",
    price: 8000,
    category: "mega-combos",
    featured: true,
    tags: ["Serves 2"],
    image: "/images/menu/sumptuous-ewa-agoyin.jpg",
    packed: true,
  },
  {
    id: "yam-egg-delight",
    name: "Yam & Egg Delight",
    description: "Four pieces of boiled yam served with rich egg sauce.",
    price: 4500,
    category: "mega-combos",
    image: "/images/menu/yam-egg-delight.jpg",
    packed: true,
  },
  {
    id: "plantain-paradise",
    name: "Plantain Paradise",
    description:
      "Sixteen pieces of golden fried plantain accompanied with savoury egg sauce.",
    price: 6500,
    category: "mega-combos",
    image: "/images/menu/plantain-paradise.jpg",
    packed: true,
  },

  /* -------------------------------- MAIN MEALS ------------------------------ */
  {
    id: "coconut-rice",
    name: "Coconut Rice",
    description: "Fragrant rice slow-cooked in fresh coconut milk.",
    price: 1500,
    unit: "per portion",
    category: "main-meals",
    featured: true,
    image: "/images/menu/coconut-rice.jpg",
  },
  {
    id: "smokey-party-jollof-rice",
    name: "Smokey Party Jollof Rice",
    description: "Our signature party jollof — deep pepper base, unmistakable smoke.",
    price: 1200,
    unit: "per portion",
    category: "main-meals",
    featured: true,
    tags: ["Best seller"],
    image: "/images/menu/smokey-party-jollof-rice.jpg",
  },
  {
    id: "fried-rice",
    name: "Fried Rice",
    description: "Wok-tossed with sweet peppers, garden vegetables and seasoning.",
    price: 1700,
    unit: "per portion",
    category: "main-meals",
    featured: true,
    image: "/images/menu/fried-rice.jpg",
  },
  {
    id: "jollof-spaghetti",
    name: "Jollof Spaghetti",
    description: "Spaghetti cooked down in our rich jollof sauce.",
    price: 1500,
    unit: "per portion",
    category: "main-meals",
    image: "/images/menu/jollof-spaghetti.jpg",
  },
  {
    id: "ofada-rice",
    name: "Ofada Rice",
    description: "Locally grown, stone-ground ofada rice with its distinct aroma.",
    price: 2000,
    unit: "per portion",
    category: "main-meals",
    featured: true,
    image: "/images/menu/ofada-rice.jpg",
  },
  {
    id: "ofada-sauce",
    name: "Ofada Sauce",
    description: "The classic ayamase-style green pepper sauce.",
    price: 1200,
    unit: "per portion",
    category: "main-meals",
    image: "/images/menu/ofada-sauce.jpg",
  },
  {
    id: "white-rice",
    name: "White Rice",
    description: "Perfectly steamed long grain rice.",
    price: 900,
    unit: "per portion",
    category: "main-meals",
    image: "/images/menu/white-rice.jpg",
  },
  {
    id: "white-rice-and-beans",
    name: "White Rice and Beans",
    description: "Steamed rice folded through soft, seasoned beans.",
    price: 1200,
    unit: "per portion",
    category: "main-meals",
    image: "/images/menu/white-rice-and-beans.jpg",
  },
  {
    id: "porridge-beans",
    name: "Porridge Beans",
    description: "Slow-simmered beans porridge, rich and comforting.",
    price: 1000,
    unit: "per portion",
    category: "main-meals",
    image: "/images/menu/porridge-beans.jpg",
  },
  {
    id: "yam-porridge",
    name: "Yam Porridge",
    description: "Tender yam cooked down in a spiced palm oil base.",
    price: 1500,
    unit: "per portion",
    category: "main-meals",
    image: "/images/menu/yam-porridge.jpg",
  },

  /* --------------------------------- PROTEIN -------------------------------- */
  {
    id: "hake-fish",
    name: "Hake Fish",
    description: "Seasoned and fried until golden.",
    price: 2000,
    category: "proteins",
    image: "/images/menu/hake-fish.jpg",
  },
  {
    id: "titus-fish",
    name: "Titus Fish",
    description: "Whole titus, marinated and fried to order.",
    price: 2000,
    category: "proteins",
    image: "/images/menu/titus-fish.jpg",
  },
  {
    id: "peppered-fried-turkey",
    name: "Peppered Fried Turkey",
    description: "Fried turkey tossed in our house pepper sauce.",
    price: 3000,
    variants: [
      { label: "Medium", price: 3000 },
      { label: "Large", price: 5700 },
    ],
    category: "proteins",
    featured: true,
    tags: ["Grills"],
    image: "/images/menu/peppered-fried-turkey.jpg",
  },
  {
    id: "peppered-fried-chicken",
    name: "Peppered Fried Chicken",
    description: "Golden fried chicken glazed in peppered sauce.",
    price: 2200,
    variants: [
      { label: "Medium", price: 2200 },
      { label: "Large", price: 3000 },
    ],
    category: "proteins",
    featured: true,
    tags: ["Grills"],
    image: "/images/menu/peppered-fried-chicken.jpg",
  },
  {
    id: "peppered-fried-beef",
    name: "Peppered Fried Beef",
    description: "Tender beef cuts, fried and peppered.",
    price: 800,
    category: "proteins",
    image: "/images/menu/peppered-fried-beef.jpg",
  },
  {
    id: "boiled-eggs",
    name: "Boiled Eggs",
    description: "Simple, and never out of place.",
    price: 500,
    category: "proteins",
    image: "/images/menu/boiled-eggs.jpg",
  },

  /* ---------------------------------- SIDES --------------------------------- */
  {
    id: "fried-plantain",
    name: "Fried Plantain",
    description: "Sweet ripe plantain, fried to a caramelised edge.",
    price: 500,
    category: "sides",
    featured: true,
    image: "/images/menu/fried-plantain.jpg",
  },
  {
    id: "moin-moin",
    name: "Moin-Moin",
    description: "Steamed bean pudding, soft and richly seasoned.",
    price: 1000,
    category: "sides",
    image: "/images/menu/moin-moin.jpg",
  },
  {
    id: "peppered-ponmo",
    name: "Peppered Ponmo",
    description: "Ponmo in a smoky pepper sauce.",
    price: 600,
    category: "sides",
    image: "/images/menu/peppered-ponmo.jpg",
  },
  {
    id: "coleslaw-salad",
    name: "Coleslaw Salad",
    description: "Crisp, creamy and cold — the perfect counterweight.",
    price: 1500,
    category: "sides",
    image: "/images/menu/coleslaw-salad.jpg",
  },

  /* ----------------------------- SOUPS & SWALLOWS --------------------------- */
  {
    id: "egusi-soup",
    name: "Egusi Soup",
    description: "Ground melon seed soup, thick with greens and protein.",
    price: 1200,
    category: "soups-swallows",
    featured: true,
    tags: ["Bulk orders"],
    image: "/images/menu/egusi-soup.jpg",
  },
  {
    id: "efo-riro",
    name: "Efo-Riro",
    description: "Rich Yoruba spinach stew, generous with pepper and locust bean.",
    price: 1500,
    category: "soups-swallows",
    featured: true,
    tags: ["Bulk orders"],
    image: "/images/menu/efo-riro.jpg",
  },
  {
    id: "ogbono-soup",
    name: "Ogbono Soup",
    description: "Draw soup built on ground ogbono, deep and savoury.",
    price: 1200,
    category: "soups-swallows",
    tags: ["Bulk orders"],
    image: "/images/menu/ogbono-soup.jpg",
  },
  {
    id: "eba",
    name: "Eba",
    description: "Freshly turned garri swallow.",
    price: 600,
    category: "soups-swallows",
    image: "/images/menu/eba.jpg",
  },
  {
    id: "amala",
    name: "Amala",
    description: "Smooth yam flour swallow, turned to order.",
    price: 600,
    category: "soups-swallows",
    image: "/images/menu/amala.jpg",
  },
  {
    id: "poundo",
    name: "Poundo",
    description: "Soft pounded yam, the classic partner to any soup.",
    price: 700,
    category: "soups-swallows",
    image: "/images/menu/poundo.jpg",
  },

  /* --------------------------- SANDWICHES & SALADS -------------------------- */
  {
    id: "club-sandwich",
    name: "Club Sandwich",
    description: "Triple-stacked, layered and cut to order.",
    price: 4500,
    category: "sandwiches-salads",
    featured: true,
    image: "/images/menu/club-sandwich.jpg",
  },
  {
    id: "chicken-salad",
    name: "Chicken Salad",
    description: "Grilled chicken over crisp garden vegetables.",
    price: 6000,
    category: "sandwiches-salads",
    featured: true,
    image: "/images/menu/chicken-salad.jpg",
  },

  /* ------------------------------ DRINKS & BEVERAGES ------------------------ */
  {
    id: "coca-cola-50cl",
    name: "Coca-Cola 50cl PET",
    description: "Served chilled.",
    price: 700,
    category: "drinks",
    image: "/images/menu/coca-cola-50cl.jpg",
    fit: "contain",
  },
  {
    id: "sprite-50cl",
    name: "Sprite 50cl PET",
    description: "Served chilled.",
    price: 700,
    category: "drinks",
    image: "/images/menu/sprite-50cl.jpg",
    fit: "contain",
  },
  {
    id: "fanta-50cl",
    name: "Fanta 50cl PET",
    description: "Served chilled.",
    price: 700,
    category: "drinks",
    image: "/images/menu/fanta-50cl.jpg",
    fit: "contain",
  },
  {
    id: "water-50cl",
    name: "Water 50cl PET",
    description: "Chilled table water.",
    price: 400,
    category: "drinks",
    image: "/images/menu/water-50cl.jpg",
    fit: "contain",
  },
  {
    id: "zobo-50cl",
    name: "Zobo 50cl PET",
    description: "House-brewed hibiscus, lightly spiced.",
    price: 1500,
    category: "drinks",
    featured: true,
    tags: ["House made"],
    image: "/images/menu/zobo-50cl.jpg",
    fit: "contain",
  },
  {
    id: "five-alive-berry-blast",
    name: "5 Alive Berry Blast",
    description: "Chilled berry juice blend.",
    price: 3200,
    category: "drinks",
    image: "/images/menu/five-alive-berry-blast.jpg",
    fit: "contain",
  },
  {
    id: "five-alive-pulpy-orange",
    name: "5 Alive Pulpy Orange",
    description: "Chilled pulpy orange juice.",
    price: 3200,
    category: "drinks",
    image: "/images/menu/five-alive-pulpy-orange.jpg",
    fit: "contain",
  },
  {
    id: "lacasera-50cl",
    name: "Lacasera 50cl PET",
    description: "Served chilled.",
    price: 400,
    category: "drinks",
    image: "/images/menu/lacasera-50cl.jpg",
    fit: "contain",
  },
  {
    id: "smoov-chapman-50cl",
    name: "Smoov Chapman 50cl PET",
    description: "The Lagos classic, bottled and chilled.",
    price: 600,
    category: "drinks",
    image: "/images/menu/smoov-chapman-50cl.jpg",
    fit: "contain",
  },
];

export const featuredItems = menu.filter((item) => item.featured);

export function itemsByCategory(id: CategoryId): MenuItem[] {
  return menu.filter((item) => item.category === id);
}

export function getCategory(id: CategoryId): MenuCategory | undefined {
  return categories.find((category) => category.id === id);
}

/** Lowest price on the menu — used for schema.org priceRange. */
export const menuPriceRange = "₦₦";
