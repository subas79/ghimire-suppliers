export interface ProductCategory {
  id: string;
  title: string;
  shortDescription: string;
  overview: string;
  items: string[];
  idealFor: string[];
  image: string;
  imageAlt: string;
}

export interface Industry {
  id: string;
  title: string;
  description: string;
  supplyFocus: string;
  image: string;
  imageAlt: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Layers"
    | "BadgePercent"
    | "PackageCheck"
    | "ClipboardList"
    | "Handshake"
    | "SlidersHorizontal";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Industries We Serve", href: "#industries" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Contact", href: "#contact" },
] as const;

export const productCategories: ProductCategory[] = [
  {
    id: "cleaning-hygiene",
    title: "Cleaning & Hygiene Supplies",
    shortDescription:
      "Commercial-grade sanitation and daily housekeeping chemicals designed for high-traffic hospitality spaces.",
    overview:
      "Maintain spotless dining rooms, kitchens, washrooms, and guest areas with reliable wholesale cleaning formulations and durable janitorial tools.",
    items: [
      "Floor cleaners",
      "Dishwashing liquids",
      "Handwash",
      "Disinfectants",
      "Cleaning tools",
    ],
    idealFor: ["Hotels & Resorts", "Restaurants", "Cloud Kitchens"],
    image: "/images/categories/cleaning-hygiene.jpg",
    imageAlt:
      "Bulk commercial cleaning supplies including floor cleaner, dishwashing liquid, handwash, disinfectant sprays, and cleaning tools",
  },
  {
    id: "food-packaging",
    title: "Food Packaging Supplies",
    shortDescription:
      "Dependable takeaway and delivery packaging solutions built for dine-out, catering, and cloud kitchens.",
    overview:
      "Keep food fresh, secure, and presentation-ready from kitchen pass to customer doorstep with wholesale packaging essentials.",
    items: [
      "Takeaway containers",
      "Paper cups",
      "Food boxes",
      "Aluminium foil",
      "Disposable packaging",
    ],
    idealFor: ["Restaurants", "Cafés & Coffee Shops", "Cloud Kitchens"],
    image: "/images/categories/food-packaging.jpg",
    imageAlt:
      "Wholesale takeaway food containers, paper cups, corrugated food boxes, aluminium foil, and disposable packaging",
  },
  {
    id: "tissue-paper",
    title: "Tissue & Paper Products",
    shortDescription:
      "Consistent bulk paper hygiene supplies for guest washrooms, dining tables, and commercial prep areas.",
    overview:
      "Ensure uninterrupted front-of-house and back-of-house paper replenishment with soft, absorbent wholesale paper products.",
    items: [
      "Toilet rolls",
      "Facial tissues",
      "Kitchen rolls",
      "Paper napkins",
    ],
    idealFor: ["Hotels & Resorts", "Restaurants", "Catering Companies"],
    image: "/images/categories/tissue-paper.jpg",
    imageAlt:
      "Stacked bulk toilet rolls, facial tissue boxes, kitchen paper rolls, and folded paper napkins",
  },
  {
    id: "grocery-kitchen",
    title: "Grocery & Kitchen Essentials",
    shortDescription:
      "Core bulk pantry staples and dry ingredients sourced to keep commercial kitchens running smoothly.",
    overview:
      "Streamline daily culinary purchasing with dependable wholesale volumes of foundational dry groceries, oils, and spices.",
    items: [
      "Rice",
      "Cooking oil",
      "Flour",
      "Sugar",
      "Spices and dry groceries",
    ],
    idealFor: ["Restaurants", "Hotels & Resorts", "Catering Companies"],
    image: "/images/categories/grocery-kitchen.jpg",
    imageAlt:
      "Wholesale sacks of rice, cooking oil, flour, sugar, and culinary spices for commercial kitchens",
  },
  {
    id: "cafe-bakery",
    title: "Café & Bakery Supplies",
    shortDescription:
      "Specialty beverage and baking inputs tailored for espresso bars, patisseries, and dessert counters.",
    overview:
      "Support consistent beverage menus and daily baking production with reliable café and bakery wholesale staples.",
    items: [
      "Coffee supplies",
      "Bakery ingredients",
      "Chocolate and syrups",
      "Baking essentials",
    ],
    idealFor: ["Cafés & Coffee Shops", "Bakeries", "Hotels & Resorts"],
    image: "/images/categories/cafe-bakery.jpg",
    imageAlt:
      "Café and bakery supplies including coffee beans, chocolate, syrups, and baking ingredients",
  },
  {
    id: "laundry-supplies",
    title: "Laundry Supplies",
    shortDescription:
      "Heavy-duty fabric care solutions formulated for hotel linens, table cloths, and staff uniforms.",
    overview:
      "Protect linen longevity and maintain crisp guest standards with wholesale laundry detergents, softeners, and stain treatment.",
    items: [
      "Laundry detergents",
      "Fabric softeners",
      "Stain removers",
      "Laundry chemicals",
    ],
    idealFor: ["Hotels & Resorts", "Catering Companies"],
    image: "/images/categories/laundry-supplies.jpg",
    imageAlt:
      "Commercial hotel laundry detergents, fabric softeners, stain removers, and folded white towels",
  },
  {
    id: "hotel-amenities",
    title: "Hotel Guest Amenities",
    shortDescription:
      "Thoughtful room-ready guest essentials designed to deliver a clean, welcoming stay experience.",
    overview:
      "Equip guest rooms and suites efficiently with coordinated wholesale toiletries, slippers, and everyday hospitality amenities.",
    items: [
      "Toiletries",
      "Guest-use essentials",
      "Hotel slippers",
      "Basic hospitality amenities",
    ],
    idealFor: ["Hotels & Resorts"],
    image: "/images/categories/hotel-amenities.jpg",
    imageAlt:
      "Hotel guest amenities tray featuring toiletries, wrapped essentials, slippers, and folded towels",
  },
  {
    id: "kitchen-restaurant",
    title: "Kitchen & Restaurant Essentials",
    shortDescription:
      "Practical back-of-house tools, food storage, and daily service supplies for busy hospitality teams.",
    overview:
      "Keep prep stations organized and service lines efficient with durable kitchen tools, containers, and restaurant operational items.",
    items: [
      "Kitchen tools",
      "Storage containers",
      "Restaurant operational supplies",
    ],
    idealFor: ["Restaurants", "Cloud Kitchens", "Catering Companies"],
    image: "/images/categories/kitchen-restaurant.jpg",
    imageAlt:
      "Stainless steel kitchen tools, food storage containers, and restaurant operational supplies",
  },
];

export const industriesServed: Industry[] = [
  {
    id: "hotels-resorts",
    title: "Hotels & Resorts",
    description:
      "End-to-end housekeeping, guest amenities, laundry care, and F&B kitchen supplies delivered on a dependable schedule.",
    supplyFocus: "Amenities, Laundry, Cleaning & F&B Staples",
    image: "/images/industries/hotels-resorts.jpg",
    imageAlt: "Clean modern hotel lobby and hospitality interior in Nepal",
  },
  {
    id: "restaurants",
    title: "Restaurants",
    description:
      "Daily kitchen groceries, sanitation supplies, paper napkins, and dining room operational essentials from one vendor.",
    supplyFocus: "Groceries, Hygiene, Paper & Kitchen Tools",
    image: "/images/industries/restaurants.jpg",
    imageAlt: "Modern commercial restaurant dining room prepared for service",
  },
  {
    id: "cafes-coffee-shops",
    title: "Cafés & Coffee Shops",
    description:
      "Takeaway paper cups, syrups, chocolate, napkins, and counter hygiene supplies tailored for busy café service.",
    supplyFocus: "Coffee Supplies, Syrups & Takeaway Cups",
    image: "/images/industries/cafes-coffee-shops.jpg",
    imageAlt: "Warm café counter with espresso station and takeaway cups",
  },
  {
    id: "bakeries",
    title: "Bakeries",
    description:
      "Consistent flour, sugar, chocolate, baking essentials, and cake or pastry packaging boxes for daily production.",
    supplyFocus: "Baking Ingredients & Pastry Packaging",
    image: "/images/industries/bakeries.jpg",
    imageAlt: "Bright artisan bakery prep counter with baked goods and boxes",
  },
  {
    id: "catering-companies",
    title: "Catering Companies",
    description:
      "Event-ready bulk groceries, disposable food packaging, napkins, and kitchen hygiene supplies for high-volume service.",
    supplyFocus: "Bulk Pantry, Disposables & Event Hygiene",
    image: "/images/industries/catering-companies.jpg",
    imageAlt: "Organized banquet catering setup with service trays and napkins",
  },
  {
    id: "cloud-kitchens",
    title: "Cloud Kitchens",
    description:
      "Delivery-ready takeaway containers, aluminium foil, bulk cooking staples, and compact kitchen cleaning essentials.",
    supplyFocus: "Food Packaging, Foil & Kitchen Staples",
    image: "/images/industries/cloud-kitchens.jpg",
    imageAlt: "Modern cloud kitchen dispatch counter with takeaway containers",
  },
];

export const whyChooseBenefits: BenefitItem[] = [
  {
    id: "one-supplier",
    title: "One Supplier, Multiple Categories",
    description:
      "Reduce the hassle of purchasing from multiple vendors.",
    iconName: "Layers",
  },
  {
    id: "competitive-pricing",
    title: "Competitive Wholesale Pricing",
    description:
      "Access business-focused pricing for regular purchases.",
    iconName: "BadgePercent",
  },
  {
    id: "reliable-sourcing",
    title: "Reliable Product Sourcing",
    description:
      "We help source products based on your business requirements.",
    iconName: "PackageCheck",
  },
  {
    id: "convenient-ordering",
    title: "Convenient Ordering",
    description:
      "Contact us to request quotations and place supply orders.",
    iconName: "ClipboardList",
  },
  {
    id: "business-focused",
    title: "Business-Focused Service",
    description:
      "We aim to build long-term relationships with our business customers.",
    iconName: "Handshake",
  },
  {
    id: "flexible-procurement",
    title: "Flexible Procurement",
    description:
      "We can help arrange both regular supplies and special product requirements.",
    iconName: "SlidersHorizontal",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Share Your Requirements",
    description: "Tell us what products your business needs.",
  },
  {
    step: "02",
    title: "Receive a Wholesale Quote",
    description: "We prepare pricing based on your requirements.",
  },
  {
    step: "03",
    title: "Confirm Your Order",
    description: "Approve the quotation and confirm your order.",
  },
  {
    step: "04",
    title: "Receive Your Supplies",
    description: "We coordinate delivery based on the agreed schedule.",
  },
];

export const businessTypeOptions = [
  "Hotel & Resort",
  "Restaurant",
  "Café & Coffee Shop",
  "Bakery",
  "Catering Company",
  "Cloud Kitchen",
  "Other Hospitality Business",
] as const;
