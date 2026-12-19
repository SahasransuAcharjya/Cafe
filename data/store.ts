export type Category =
  | "Pizzas & Quick Bites"
  | "Burgers & Sandwiches"
  | "Shakes & Coolers"
  | "Desserts";

export type ItemBadge = "Student Favorite" | "Most Loved";

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  badge?: ItemBadge;
  featured?: boolean;
}

export interface CustomerReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  quote: string;
  date: string;
  highlight: string;
}

export interface WeeklyHour {
  day: string;
  shortDay: string;
  dayIndex: number; // 0 = Sun ... 6 = Sat
  openHour: number;
  openMinute: number;
  closeHour: number;
  closeMinute: number;
  display: string;
}

export const CAFE_INFO = {
  name: "Mera Mehfil Cafe",
  shortName: "Mera Mehfil",
  tagline: "Your evening corner in Basanti Colony.",
  address: "In front of UCO Bank, CL-1, Basanti Nagar, Rourkela, Odisha 769012",
  shortAddress: "Opp. UCO Bank, CL-1, Basanti Nagar, Rourkela",
  phone: "+91 79787 73471",
  phoneHref: "tel:+917978773471",
  whatsappNumber: "917978773471",
  hoursSummary: "Mon–Sat: 4:30 PM – 10:30 PM | Sun: 4:00 PM – 10:30 PM",
  rating: 5.0,
  reviewCount: 37,
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Mera+Mehfil+Cafe+CL-1+Basanti+Nagar+Rourkela+Odisha+769012",
  parkingNote:
    "Free parking lot and easy street parking right outside UCO Bank, CL-1.",
  paymentNote:
    "Accepts UPI (GPay, PhonePe, Paytm), NFC contactless tap-to-pay, debit/credit cards, and cash.",
} as const;

export const WEEKLY_HOURS: WeeklyHour[] = [
  {
    day: "Monday",
    shortDay: "Mon",
    dayIndex: 1,
    openHour: 16,
    openMinute: 30,
    closeHour: 22,
    closeMinute: 30,
    display: "4:30 PM – 10:30 PM",
  },
  {
    day: "Tuesday",
    shortDay: "Tue",
    dayIndex: 2,
    openHour: 16,
    openMinute: 30,
    closeHour: 22,
    closeMinute: 30,
    display: "4:30 PM – 10:30 PM",
  },
  {
    day: "Wednesday",
    shortDay: "Wed",
    dayIndex: 3,
    openHour: 16,
    openMinute: 30,
    closeHour: 22,
    closeMinute: 30,
    display: "4:30 PM – 10:30 PM",
  },
  {
    day: "Thursday",
    shortDay: "Thu",
    dayIndex: 4,
    openHour: 16,
    openMinute: 30,
    closeHour: 22,
    closeMinute: 30,
    display: "4:30 PM – 10:30 PM",
  },
  {
    day: "Friday",
    shortDay: "Fri",
    dayIndex: 5,
    openHour: 16,
    openMinute: 30,
    closeHour: 22,
    closeMinute: 30,
    display: "4:30 PM – 10:30 PM",
  },
  {
    day: "Saturday",
    shortDay: "Sat",
    dayIndex: 6,
    openHour: 16,
    openMinute: 30,
    closeHour: 22,
    closeMinute: 30,
    display: "4:30 PM – 10:30 PM",
  },
  {
    day: "Sunday",
    shortDay: "Sun",
    dayIndex: 0,
    openHour: 16,
    openMinute: 0,
    closeHour: 22,
    closeMinute: 30,
    display: "4:00 PM – 10:30 PM",
  },
];

export const CATEGORIES: Category[] = [
  "Pizzas & Quick Bites",
  "Burgers & Sandwiches",
  "Shakes & Coolers",
  "Desserts",
];

export const MENU_ITEMS: MenuItem[] = [
  // Pizzas & Quick Bites
  {
    id: "paneer-tikka-pizza",
    name: "Tandoori Paneer Pizza",
    category: "Pizzas & Quick Bites",
    description:
      "Hand-tossed 7\" crust topped with smoky marinated paneer, capsicum, onion, and golden mozzarella.",
    price: 189,
    badge: "Most Loved",
    featured: true,
  },
  {
    id: "farmhouse-cheese-pizza",
    name: "Classic Veg Farmhouse Pizza",
    category: "Pizzas & Quick Bites",
    description:
      "Crisp golden base loaded with sweet corn, crisp bell peppers, olives, and herbed pizza sauce.",
    price: 159,
  },
  {
    id: "peri-peri-fries",
    name: "Peri-Peri Masala Fries",
    category: "Pizzas & Quick Bites",
    description:
      "Double-crisp skin-on fries tossed warm in house peri-peri spice blend with creamy mayo dip.",
    price: 99,
    badge: "Student Favorite",
    featured: true,
  },
  {
    id: "cheesy-garlic-bread",
    name: "Pull-Apart Garlic Bread",
    category: "Pizzas & Quick Bites",
    description:
      "Toasted baguette slices brushed with garlic herb butter, chilli flakes, and melted cheese.",
    price: 119,
  },

  // Burgers & Sandwiches
  {
    id: "mehfil-crispy-burger",
    name: "Mehfil Crispy Veg Burger",
    category: "Burgers & Sandwiches",
    description:
      "Golden herb-spiced veg patty, crisp lettuce, tomato, and signature house sauce in a toasted bun.",
    price: 89,
    badge: "Student Favorite",
    featured: true,
  },
  {
    id: "paneer-zinger-burger",
    name: "Smoky Paneer Melt Burger",
    category: "Burgers & Sandwiches",
    description:
      "Crunchy cottage cheese slab glazed in smoky tandoori mayo with pickled onions and cheese slice.",
    price: 129,
    badge: "Most Loved",
  },
  {
    id: "bombay-grilled-sandwich",
    name: "Cheese Corn Grilled Sandwich",
    category: "Burgers & Sandwiches",
    description:
      "Three-layer butter-toasted sandwich packed with spiced sweet corn, green chutney, and stretchy cheese.",
    price: 109,
  },

  // Shakes & Coolers
  {
    id: "classic-cold-coffee",
    name: "Thick Cold Coffee",
    category: "Shakes & Coolers",
    description:
      "Rich slow-blended espresso coffee churned creamy with chilled milk and a velvety cocoa dusting.",
    price: 99,
    badge: "Most Loved",
    featured: true,
  },
  {
    id: "kitkat-choco-shake",
    name: "Belgian KitKat Shake",
    category: "Shakes & Coolers",
    description:
      "Indulgent chocolate shake blended with crunchy wafer bars and topped with chocolate drizzle.",
    price: 139,
    badge: "Student Favorite",
  },
  {
    id: "mint-lime-mojito",
    name: "Virgin Mint Cooler",
    category: "Shakes & Coolers",
    description:
      "Freshly muddled mint leaves, zesty lime, lightly crushed ice, and sparkling soda to refresh.",
    price: 79,
  },

  // Desserts
  {
    id: "sizzling-brownie-cup",
    name: "Warm Choco Brownie",
    category: "Desserts",
    description:
      "Fudgy eggless dark chocolate brownie served warm with rich ganache drizzle—add ice cream on request.",
    price: 119,
    badge: "Most Loved",
  },
  {
    id: "vanilla-sundae-cup",
    name: "Golden Caramel Sundae",
    category: "Desserts",
    description:
      "Chilled vanilla scoop layered with biscuit crumble, roasted nuts, and warm butterscotch syrup.",
    price: 69,
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    author: "Ananya Mohanty",
    role: "Local Guide · Basanti Nagar",
    rating: 5,
    highlight: "Cozy evening vibe",
    date: "2 weeks ago",
    quote:
      "Such a peaceful, warm evening corner right opposite UCO Bank. Warm lights, clean tables, and the Tandoori Paneer Pizza with Cold Coffee is unbeatable at these prices.",
  },
  {
    id: "rev-2",
    author: "Rohan Patra",
    role: "College Student · Rourkela",
    rating: 5,
    highlight: "Pocket-friendly prices",
    date: "1 month ago",
    quote:
      "Our go-to hangout spot after tuition and classes. Peri-Peri Fries and Crispy Veg Burger taste super fresh and never burn a hole in a student’s pocket.",
  },
  {
    id: "rev-3",
    author: "Priyanka Sahoo",
    role: "Basanti Colony Resident",
    rating: 5,
    highlight: "Spotless hygiene",
    date: "1 month ago",
    quote:
      "Being a 100% pure-veg family cafe makes ordering effortless. You can actually see how neat and hygienic the counter and seating area are kept.",
  },
  {
    id: "rev-4",
    author: "Siddharth Nayak",
    role: "Verified Google Review",
    rating: 5,
    highlight: "Friendly owner",
    date: "2 months ago",
    quote:
      "The owner welcomes every guest with a genuine smile and checks if the spice level is right. Easy parking right outside makes evening takeout a breeze.",
  },
];

export const GALLERY_PLACEHOLDERS = [
  {
    id: "slot-1",
    title: "Warm Evening Seating",
    caption: "Cozy indoor tables lit in soft amber tones",
    aspect: "aspect-[4/3]",
  },
  {
    id: "slot-2",
    title: "Fresh Pure-Veg Kitchen",
    caption: "100% vegetarian prep counter & clean plating",
    aspect: "aspect-square",
  },
  {
    id: "slot-3",
    title: "Signature Cold Coffee",
    caption: "Chilled thick blends served every evening",
    aspect: "aspect-square",
  },
  {
    id: "slot-4",
    title: "Golden Crispy Bites",
    caption: "Hand-tossed pizzas & loaded masala fries",
    aspect: "aspect-[4/3]",
  },
  {
    id: "slot-5",
    title: "CL-1 Storefront",
    caption: "Right in front of UCO Bank, Basanti Nagar",
    aspect: "aspect-[4/3]",
  },
  {
    id: "slot-6",
    title: "Student Hangout Table",
    caption: "Comfortable evening corner for friends & family",
    aspect: "aspect-[4/3]",
  },
] as const;

export function getWhatsAppOrderUrl(item?: MenuItem): string {
  const base = `https://wa.me/${CAFE_INFO.whatsappNumber}`;
  if (!item) {
    const msg =
      "Hi Mera Mehfil Cafe! I'd like to check today's availability or place a pickup order.";
    return `${base}?text=${encodeURIComponent(msg)}`;
  }
  const msg = `Hi Mera Mehfil Cafe! I'd like to order: *${item.name}* (₹${item.price}). Is it available for pickup/dine-in?`;
  return `${base}?text=${encodeURIComponent(msg)}`;
}
