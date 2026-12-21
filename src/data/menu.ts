export type MenuCategoryId =
  | "hot-beverages"
  | "cold-beverages"
  | "fast-food"
  | "snacks";

export type MenuVisualType =
  | "coffee-cup"
  | "mojito-glass"
  | "burger-roll"
  | "platter";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // INR (₹)
  isBestseller: boolean;
  isVeg: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  tagline: string;
  visualType: MenuVisualType;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "hot-beverages",
    label: "Hot Beverages",
    tagline: "Slow-brewed cups & comforting evening pours.",
    visualType: "coffee-cup",
    items: [
      {
        id: "kulhad-masala-chai",
        name: "Kulhad Masala Chai",
        description:
          "Strong Assam tea simmered with crushed ginger, green cardamom, and whole spices, served piping hot in a clay cup.",
        price: 35,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "adarak-elaichi-tea",
        name: "Adrak Elaichi Tea",
        description:
          "A soothing neighborhood classic brewed with fresh grated ginger and aromatic cardamom pods.",
        price: 30,
        isBestseller: false,
        isVeg: true,
      },
      {
        id: "mehfil-cappuccino",
        name: "Mehfil Cappuccino",
        description:
          "Smooth roasted espresso folded under silky steamed milk and a velvety micro-foam crown.",
        price: 89,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "hazelnut-latte",
        name: "Hazelnut Cafe Latte",
        description:
          "Double shot espresso sweetened lightly with toasted hazelnut syrup and creamy steamed milk.",
        price: 109,
        isBestseller: false,
        isVeg: true,
      },
      {
        id: "classic-hot-chocolate",
        name: "Rich Hot Chocolate",
        description:
          "Thick, indulgent dark cocoa melted into frothy warm milk and finished with a light cocoa dusting.",
        price: 99,
        isBestseller: false,
        isVeg: true,
      },
      {
        id: "kesar-badam-milk",
        name: "Kesar Badam Milk",
        description:
          "Warm saffron-infused milk enriched with finely crushed almonds and a whisper of cardamom.",
        price: 79,
        isBestseller: false,
        isVeg: true,
      },
    ],
  },
  {
    id: "cold-beverages",
    label: "Cold Beverages",
    tagline: "Chilled espresso blends, thick shakes & zesty coolers.",
    visualType: "mojito-glass",
    items: [
      {
        id: "thick-cold-coffee",
        name: "Thick Cold Coffee",
        description:
          "Rich slow-blended coffee churned creamy with chilled milk, ice cream, and dark cocoa dust.",
        price: 99,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "virgin-mint-mojito",
        name: "Virgin Mint Mojito",
        description:
          "Freshly muddled garden mint, tangy lime wedges, crushed ice, and crisp sparkling soda.",
        price: 79,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "blue-lagoon-cooler",
        name: "Blue Curacao Lagoon",
        description:
          "Zesty citrus refresher over crushed ice with vibrant blue syrup and a chilled lemon twist.",
        price: 89,
        isBestseller: false,
        isVeg: true,
      },
      {
        id: "peach-iced-tea",
        name: "Golden Peach Iced Tea",
        description:
          "Chilled black tea infused with ripe peach notes, fresh lemon juice, and mint leaves.",
        price: 79,
        isBestseller: false,
        isVeg: true,
      },
      {
        id: "belgian-kitkat-shake",
        name: "Belgian KitKat Shake",
        description:
          "Thick chocolate milkshake blended with crunchy wafer bars and topped with chocolate drizzle.",
        price: 139,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "oreo-brownie-shake",
        name: "Oreo Brownie Shake",
        description:
          "Velvety cookies-and-cream shake boosted with fudgy eggless brownie crumbs.",
        price: 149,
        isBestseller: false,
        isVeg: true,
      },
    ],
  },
  {
    id: "fast-food",
    label: "Fast Food",
    tagline: "Toasted buns, flaky rolls & cheesy oven-baked bites.",
    visualType: "burger-roll",
    items: [
      {
        id: "mehfil-crispy-burger",
        name: "Mehfil Crispy Veg Burger",
        description:
          "Golden herb-spiced veg patty layered with crisp lettuce, tomato, and house tangy mayo in a toasted bun.",
        price: 89,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "smoky-paneer-burger",
        name: "Smoky Paneer Melt Burger",
        description:
          "Crunchy cottage cheese fillet glazed in smoky tandoori sauce with pickled onions and melted cheese.",
        price: 129,
        isBestseller: false,
        isVeg: true,
      },
      {
        id: "paneer-tikka-roll",
        name: "Paneer Tikka Kathi Roll",
        description:
          "Char-grilled spiced paneer cubes, crunchy onions, mint chutney, and chaat masala wrapped in a flaky paratha.",
        price: 119,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "tandoori-paneer-pizza",
        name: "Tandoori Paneer Pizza",
        description:
          "Hand-tossed 7\" golden crust topped with smoky marinated paneer, capsicum, onion, and bubbling mozzarella.",
        price: 189,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "cheese-corn-sandwich",
        name: "Cheese Corn Grilled Sandwich",
        description:
          "Three-layer butter-toasted sandwich stuffed with spiced sweet corn, green chutney, and stretchy cheese.",
        price: 109,
        isBestseller: false,
        isVeg: true,
      },
      {
        id: "white-sauce-pasta",
        name: "Creamy Alfredo Penne",
        description:
          "Al dente penne tossed in garlicky herb cream sauce with olives, broccoli, sweet corn, and parmesan-style seasoning.",
        price: 169,
        isBestseller: false,
        isVeg: true,
      },
    ],
  },
  {
    id: "snacks",
    label: "Snacks",
    tagline: "Crisp sharing plates & pocket-friendly evening munchies.",
    visualType: "platter",
    items: [
      {
        id: "peri-peri-fries",
        name: "Peri-Peri Masala Fries",
        description:
          "Double-crisp skin-on potato fries dusted warm with house peri-peri seasoning and served with garlic mayo.",
        price: 99,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "loaded-cheese-nachos",
        name: "Loaded Cheese Nachos",
        description:
          "Crunchy corn tortilla chips drizzled with warm cheese sauce, tangy salsa, jalapenos, and sweet corn.",
        price: 129,
        isBestseller: false,
        isVeg: true,
      },
      {
        id: "pull-apart-garlic-bread",
        name: "Cheesy Garlic Bread",
        description:
          "Toasted baguette slices brushed with herb garlic butter, chilli flakes, and melted mozzarella.",
        price: 119,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "crispy-corn-pepper",
        name: "Crispy Salt & Pepper Corn",
        description:
          "Lightly battered golden sweet corn kernels tossed with diced peppers, spring onion, and cracked pepper.",
        price: 109,
        isBestseller: false,
        isVeg: true,
      },
      {
        id: "veg-steamed-momos",
        name: "Classic Veg Momos (6 pcs)",
        description:
          "Delicate steamed dumplings filled with finely chopped cabbage, carrot, and ginger, served with spicy red chutney.",
        price: 89,
        isBestseller: true,
        isVeg: true,
      },
      {
        id: "mehfil-evening-platter",
        name: "Mehfil Sharing Platter",
        description:
          "A crowd-pleasing combo of peri-peri fries, 2 crispy veg sliders, cheesy garlic bread, and house dips.",
        price: 199,
        isBestseller: false,
        isVeg: true,
      },
    ],
  },
];

export const ALL_MENU_ITEMS: (MenuItem & { categoryId: MenuCategoryId; categoryLabel: string })[] =
  MENU_CATEGORIES.flatMap((category) =>
    category.items.map((item) => ({
      ...item,
      categoryId: category.id,
      categoryLabel: category.label,
    }))
  );

export function formatINR(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}
