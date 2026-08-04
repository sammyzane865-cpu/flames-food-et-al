/**
 * Gallery — built from the client's own dish photography.
 * To add more: drop files into /public/images/gallery/ and add an entry here.
 */

export interface GalleryImage {
  id: string;
  caption: string;
  category: "Food" | "Combos" | "Soups" | "Grills" | "Packs" | "Restaurant";
  /** Controls the masonry row span. */
  aspect: "tall" | "wide" | "square";
  src?: string;
}

export const galleryImages: GalleryImage[] = [
  /* The client's own photography leads the gallery. */
  {
    id: "g-shopfront",
    caption: "The shopfront on Ogunnaike Avenue",
    category: "Restaurant",
    aspect: "square",
    src: "/images/gallery/shopfront.jpg",
  },
  {
    id: "g-dining-room",
    caption: "The dining room",
    category: "Restaurant",
    aspect: "wide",
    src: "/images/gallery/dining-room.jpg",
  },
  {
    id: "g-serving-counter",
    caption: "Today's servings on the hot counter",
    category: "Restaurant",
    aspect: "wide",
    src: "/images/gallery/serving-counter.jpg",
  },
  {
    id: "g-packs-close",
    caption: "Jollof, coconut rice, chicken and plantain, packed",
    category: "Packs",
    aspect: "tall",
    src: "/images/gallery/packs-close.jpg",
  },
  {
    id: "g-packs-batch",
    caption: "A batch of packs going out",
    category: "Packs",
    aspect: "wide",
    src: "/images/gallery/packs-batch.jpg",
  },
  {
    id: "g-lunch-packs",
    caption: "Single packs, boxed and ready to go",
    category: "Packs",
    aspect: "wide",
    src: "/images/gallery/lunch-packs.jpg",
  },
  {
    id: "g-hot-counter",
    caption: "Rice, beans, stew and plantain, ready to serve",
    category: "Restaurant",
    aspect: "wide",
    src: "/images/gallery/hot-counter.jpg",
  },
  {
    id: "g-front-counter",
    caption: "The front counter and chilled drinks",
    category: "Restaurant",
    aspect: "wide",
    src: "/images/gallery/front-counter.jpg",
  },
  {
    id: "g-jollof",
    caption: "Smokey party jollof rice",
    category: "Food",
    aspect: "wide",
    src: "/images/menu/smokey-party-jollof-rice.jpg",
  },
  {
    id: "g-feast",
    caption: "The Jollof Feast Box",
    category: "Combos",
    aspect: "square",
    src: "/images/menu/jollof-feast-box.jpg",
  },
  {
    id: "g-turkey",
    caption: "Peppered fried turkey",
    category: "Grills",
    aspect: "square",
    src: "/images/menu/peppered-fried-turkey.jpg",
  },
  {
    id: "g-egusi",
    caption: "Egusi soup",
    category: "Soups",
    aspect: "tall",
    src: "/images/menu/egusi-soup.jpg",
  },
  {
    id: "g-ewa",
    caption: "Sumptuous Ewa-Agoyin",
    category: "Combos",
    aspect: "tall",
    src: "/images/menu/sumptuous-ewa-agoyin.jpg",
  },
  {
    id: "g-friedrice",
    caption: "Fried rice",
    category: "Food",
    aspect: "wide",
    src: "/images/menu/fried-rice.jpg",
  },
  {
    id: "g-efo",
    caption: "Efo-riro",
    category: "Soups",
    aspect: "wide",
    src: "/images/menu/efo-riro.jpg",
  },
  {
    id: "g-chicken",
    caption: "Peppered fried chicken",
    category: "Grills",
    aspect: "wide",
    src: "/images/menu/peppered-fried-chicken.jpg",
  },
  {
    id: "g-ofada",
    caption: "Ofada rice",
    category: "Food",
    aspect: "square",
    src: "/images/menu/ofada-rice.jpg",
  },
  {
    id: "g-plantain",
    caption: "Plantain Paradise",
    category: "Combos",
    aspect: "square",
    src: "/images/menu/plantain-paradise.jpg",
  },
  {
    id: "g-ogbono",
    caption: "Ogbono soup",
    category: "Soups",
    aspect: "wide",
    src: "/images/menu/ogbono-soup.jpg",
  },
  {
    id: "g-beef",
    caption: "Peppered fried beef",
    category: "Grills",
    aspect: "square",
    src: "/images/menu/peppered-fried-beef.jpg",
  },
  {
    id: "g-spaghetti",
    caption: "Jollof spaghetti",
    category: "Food",
    aspect: "wide",
    src: "/images/menu/jollof-spaghetti.jpg",
  },
  {
    id: "g-sandwich",
    caption: "Club sandwich",
    category: "Food",
    aspect: "tall",
    src: "/images/menu/club-sandwich.jpg",
  },
  {
    id: "g-salad",
    caption: "Chicken salad",
    category: "Food",
    aspect: "tall",
    src: "/images/menu/chicken-salad.jpg",
  },
  {
    id: "g-ponmo",
    caption: "Peppered ponmo",
    category: "Grills",
    aspect: "square",
    src: "/images/menu/peppered-ponmo.jpg",
  },
  {
    id: "g-yamegg",
    caption: "Yam & egg delight",
    category: "Combos",
    aspect: "tall",
    src: "/images/menu/yam-egg-delight.jpg",
  },
  {
    id: "g-fish",
    caption: "Titus fish",
    category: "Grills",
    aspect: "wide",
    src: "/images/menu/titus-fish.jpg",
  },
];

export const galleryCategories = [
  "All",
  "Restaurant",
  "Packs",
  "Food",
  "Combos",
  "Soups",
  "Grills",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];
