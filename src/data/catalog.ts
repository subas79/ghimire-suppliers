export interface ProductItem {
  id: string;
  name: string;
  categoryId: string;
  subgroup: string;
  note?: string;
  image: string;
  imageAlt: string;
}

export interface ProductCategory {
  id: string;
  title: string;
  shortLabel: string;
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
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Products", href: "/products" },
  { label: "Veggies", href: "/veggies" },
  { label: "Industries We Serve", href: "/#industries" },
  { label: "Why Choose Us", href: "/#why-choose-us" },
  { label: "Contact", href: "/#contact" },
] as const;

export const productCategories: ProductCategory[] = [
  {
    id: "cleaning-hygiene",
    title: "Cleaning & Hygiene (Sarsafai)",
    shortLabel: "Sarsafai & Hygiene",
    shortDescription:
      "Complete sarsafai supplies including phenyl, saraf, sabun, harpic, odonil, dishwashers, garbage bags, and housekeeping tools.",
    overview:
      "Keep kitchens, washrooms, guest rooms, and dining halls spotless with wholesale sarsafai essentials, commercial disinfectants, paper products, and housekeeping supplies.",
    items: [
      "Phenyl (Finel) & Disinfectants",
      "Detergent Powder (Saraf) & Soap (Sabun)",
      "Dishwashing Liquid & Bar (Dalla)",
      "Harpic, Odonil & Room Fresheners",
      "Floor Wiper (Dyer), Pocha, Dustbin & Garbage Bags",
    ],
    idealFor: ["Hotels & Resorts", "Restaurants", "Cloud Kitchens"],
    image: "/images/categories/cleaning-hygiene.jpg",
    imageAlt:
      "Bulk commercial cleaning supplies including floor cleaner, dishwashing liquid, handwash, disinfectant sprays, and cleaning tools",
  },
  {
    id: "grocery-kitchen",
    title: "Grocery & Kitchen (Khadhyanna)",
    shortLabel: "Khadhyanna & Groceries",
    shortDescription:
      "Bulk khadhyanna staples including Basmati, Jeera & Sona rice varieties, Sunflower, Bhatmas & Tori oils, and essential daal.",
    overview:
      "Source dependable bulk rice, cooking oils, lentils, pulses, flour, sugar, and culinary spices tailored for daily commercial kitchen production across Nepal.",
    items: [
      "Basmati, Jeera & Sona Rice Varieties",
      "Sunflower ABC, Bhatmas & Gyan Tori Oils",
      "Rato Daal, Kaalo Daal, Chana Geda & Mung Khosta",
      "Flour, Sugar & Salt",
      "Whole & Ground Spices",
    ],
    idealFor: ["Restaurants", "Hotels & Resorts", "Catering Companies"],
    image: "/images/categories/grocery-kitchen.jpg",
    imageAlt:
      "Wholesale sacks of rice, cooking oil, flour, sugar, and culinary spices for commercial kitchens",
  },
  {
    id: "frozen-dairy-water",
    title: "Frozen, Dairy & Water Supplies",
    shortLabel: "Frozen, Dairy & Water",
    shortDescription:
      "Wholesale cheese, cooking cream, fresh and UHT milk, butter, curd, frozen kitchen items, and bottled drinking water.",
    overview:
      "Reliable daily and scheduled procurement of dairy essentials, cold-chain frozen kitchen items, and commercial drinking water for hospitality kitchens and cafés.",
    items: [
      "Mozzarella, Cheddar, Processed Cheese & Paneer",
      "Cooking & Whipping Cream",
      "Fresh & UHT Milk, Butter & Curd",
      "Bottled & Jar Drinking Water",
      "Frozen Kitchen Items & Other Dairy Products",
    ],
    idealFor: ["Cafés & Coffee Shops", "Restaurants", "Hotels & Resorts"],
    image: "/images/categories/frozen-dairy-water.jpg",
    imageAlt:
      "Wholesale cheese blocks, fresh cream, milk cartons, butter, and sealed mineral water bottles",
  },
  {
    id: "vegetables-produce",
    title: "Vegetables & Hardy Produce",
    shortLabel: "Hardy Vegetables",
    shortDescription:
      "Bulk potatoes, onions, garlic, ginger, and non-rotting root vegetables suited for commercial kitchen storage.",
    overview:
      "Steady wholesale supply of potatoes and long-shelf-life, non-perishable kitchen vegetables sorted for dependable commercial prep and minimal spoilage.",
    items: [
      "Potatoes (Bulk Wholesale)",
      "Dry Red & Kitchen Onions",
      "Garlic & Fresh Ginger",
      "Carrots, Beetroot & Radish",
      "Other Hardy Non-Perishable Vegetables",
    ],
    idealFor: ["Restaurants", "Catering Companies", "Cloud Kitchens"],
    image: "/images/categories/vegetables-produce.jpg",
    imageAlt:
      "Wholesale crates of potatoes, onions, garlic, ginger, and hardy root vegetables",
  },
  {
    id: "alcohol-bar",
    title: "Alcohol & Bar Supplies",
    shortLabel: "Alcohol & Bar",
    shortDescription:
      "Wholesale spirits, beer, wine, mixers, and bar beverage supplies for licensed hotels, lounges, and restaurants.",
    overview:
      "Coordinated wholesale beverage procurement for licensed hospitality venues, covering domestic and imported spirits, beers, wines, mixers, and bar consumables.",
    items: [
      "Whisky, Vodka, Rum & Gin",
      "Bottled & Canned Beers",
      "Red, White & Sparkling Wines",
      "Brandy & Bar Liqueurs",
      "Mixers, Soda, Tonic & Soft Drinks",
    ],
    idealFor: ["Hotels & Resorts", "Restaurants", "Catering Companies"],
    image: "/images/categories/alcohol-bar.jpg",
    imageAlt:
      "Hospitality bar bottles, wine bottles, mixers, and barware on a dark counter",
  },
  {
    id: "food-packaging",
    title: "Food Packaging Supplies",
    shortLabel: "Food Packaging",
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
    shortLabel: "Tissue & Paper",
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
    id: "cafe-bakery",
    title: "Café & Bakery Supplies",
    shortLabel: "Café & Bakery",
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
    shortLabel: "Laundry",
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
    shortLabel: "Guest Amenities",
    shortDescription:
      "Thoughtful room-ready guest essentials designed to deliver a clean, welcoming stay experience.",
    overview:
      "Equip guest rooms and suites efficiently with coordinated wholesale toiletries, slippers, towels, and everyday hospitality amenities.",
    items: [
      "Toiletries",
      "Guest-use essentials",
      "Hotel slippers",
      "Towels (Tawal) & Room Basics",
    ],
    idealFor: ["Hotels & Resorts"],
    image: "/images/categories/hotel-amenities.jpg",
    imageAlt:
      "Hotel guest amenities tray featuring toiletries, wrapped essentials, slippers, and folded towels",
  },
  {
    id: "kitchen-restaurant",
    title: "Kitchen & Restaurant Essentials",
    shortLabel: "Kitchen Tools",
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
  {
    id: "custom-sourcing",
    title: "Other Items & Custom Sourcing",
    shortLabel: "Other Items",
    shortDescription:
      "Additional operational items and specialized hospitality supplies arranged upon business requirement.",
    overview:
      "Need specific items beyond our standard categories? Share your custom procurement list and our team will source and quote them for your property.",
    items: [
      "Custom restaurant & hotel items",
      "Specialty dry & cold items on request",
      "Seasonal bulk procurement",
      "Consolidated multi-category dispatches",
    ],
    idealFor: ["Hotels & Resorts", "Restaurants", "Catering Companies"],
    image: "/images/categories/custom-sourcing.jpg",
    imageAlt:
      "Sealed corrugated wholesale supply cartons stacked cleanly for consolidated hospitality dispatch",
  },
];

export const productDirectory: ProductItem[] = [
  // Cleaning & Hygiene (Sarsafai)
  {
    id: "sarsafai-finel",
    name: "Phenyl (Finel)",
    categoryId: "cleaning-hygiene",
    subgroup: "Floor & Surface Hygiene",
    note: "Commercial floor disinfectant & deodorizer",
      image: "/images/products/sarsafai-finel.jpg",
    imageAlt: "Phenyl (Finel) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-saraf",
    name: "Detergent Powder (Saraf)",
    categoryId: "cleaning-hygiene",
    subgroup: "Washing & Cleaning",
    note: "Multi-purpose wholesale washing powder",
      image: "/images/products/sarsafai-saraf.jpg",
    imageAlt: "Detergent Powder (Saraf) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-sabun",
    name: "Soap (Sabun)",
    categoryId: "cleaning-hygiene",
    subgroup: "Personal & Utility",
    note: "Bath & utility washing soap bars",
      image: "/images/products/sarsafai-sabun.jpg",
    imageAlt: "Soap (Sabun) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-handwash",
    name: "Hand Washing Liquid",
    categoryId: "cleaning-hygiene",
    subgroup: "Personal Hygiene",
    note: "Dispenser packs & bulk refill cans",
      image: "/images/products/sarsafai-handwash.jpg",
    imageAlt: "Hand Washing Liquid wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-dyer",
    name: "Floor Wiper (Dyer)",
    categoryId: "cleaning-hygiene",
    subgroup: "Cleaning Tools",
    note: "Heavy-duty rubber squeegee & floor dryer",
      image: "/images/products/sarsafai-dyer.jpg",
    imageAlt: "Floor Wiper (Dyer) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-pocha",
    name: "Floor Mop & Pocha",
    categoryId: "cleaning-hygiene",
    subgroup: "Cleaning Tools",
    note: "Commercial mops & absorbent floor cloths",
      image: "/images/products/sarsafai-pocha.jpg",
    imageAlt: "Floor Mop & Pocha wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-harpic",
    name: "Toilet Cleaner (Harpic)",
    categoryId: "cleaning-hygiene",
    subgroup: "Washroom Sanitation",
    note: "Deep-cleaning toilet & ceramic descaler",
      image: "/images/products/sarsafai-harpic.jpg",
    imageAlt: "Toilet Cleaner (Harpic) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-odonil",
    name: "Washroom Freshener (Odonil)",
    categoryId: "cleaning-hygiene",
    subgroup: "Air Care",
    note: "Washroom air freshener blocks & gels",
      image: "/images/products/sarsafai-odonil.jpg",
    imageAlt: "Washroom Freshener (Odonil) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-freshener",
    name: "Room & Air Freshener",
    categoryId: "cleaning-hygiene",
    subgroup: "Air Care",
    note: "Spray & aerosol room fresheners",
      image: "/images/products/sarsafai-freshener.jpg",
    imageAlt: "Room & Air Freshener wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-sanitizer",
    name: "Hand & Surface Sanitizer",
    categoryId: "cleaning-hygiene",
    subgroup: "Sanitation",
    note: "Alcohol-based bulk sanitizing solutions",
      image: "/images/products/sarsafai-sanitizer.jpg",
    imageAlt: "Hand & Surface Sanitizer wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-dishwash",
    name: "Dishwashing Liquid & Bar (Dalla)",
    categoryId: "cleaning-hygiene",
    subgroup: "Kitchen Cleaning",
    note: "Liquid dishwash cans & scouring bars",
      image: "/images/products/sarsafai-dishwash.jpg",
    imageAlt: "Dishwashing Liquid & Bar (Dalla) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-bleach",
    name: "Bleaching Powder",
    categoryId: "cleaning-hygiene",
    subgroup: "Sanitation",
    note: "Bulk sanitation & whitening powder",
      image: "/images/products/sarsafai-bleach.jpg",
    imageAlt: "Bleaching Powder wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-dustbin",
    name: "Dustbins",
    categoryId: "cleaning-hygiene",
    subgroup: "Waste Management",
    note: "Pedal, swing & heavy-duty waste bins",
      image: "/images/products/sarsafai-dustbin.jpg",
    imageAlt: "Dustbins wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-clothes",
    name: "Cleaning Cloths",
    categoryId: "cleaning-hygiene",
    subgroup: "Cleaning Tools",
    note: "Microfiber wipes & kitchen duster cloths",
      image: "/images/products/sarsafai-clothes.jpg",
    imageAlt: "Cleaning Cloths wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-toilet-paper",
    name: "Toilet Paper",
    categoryId: "cleaning-hygiene",
    subgroup: "Paper Hygiene",
    note: "Standard & jumbo commercial rolls",
      image: "/images/products/sarsafai-toilet-paper.jpg",
    imageAlt: "Toilet Paper wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-tissue",
    name: "Tissue Paper",
    categoryId: "cleaning-hygiene",
    subgroup: "Paper Hygiene",
    note: "Box tissues, pocket packs & table napkins",
      image: "/images/products/sarsafai-tissue.jpg",
    imageAlt: "Tissue Paper wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-garbage-bag",
    name: "Garbage Bags",
    categoryId: "cleaning-hygiene",
    subgroup: "Waste Management",
    note: "Small, medium & heavy-duty bulk rolls",
      image: "/images/products/sarsafai-garbage-bag.jpg",
    imageAlt: "Garbage Bags wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-tawal",
    name: "Towels (Tawal)",
    categoryId: "cleaning-hygiene",
    subgroup: "Linen & Utility",
    note: "Kitchen, hand & guest bath towels",
      image: "/images/products/sarsafai-tawal.jpg",
    imageAlt: "Towels (Tawal) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-laundry-detergent",
    name: "Laundry Detergent",
    categoryId: "cleaning-hygiene",
    subgroup: "Laundry Care",
    note: "Commercial liquid & powder detergents",
      image: "/images/products/sarsafai-laundry-detergent.jpg",
    imageAlt: "Laundry Detergent wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "sarsafai-others",
    name: "Other Relevant Sarsafai & Cleaning Items",
    categoryId: "cleaning-hygiene",
    subgroup: "Custom Request",
    note: "Glass cleaners, scrubbers, brooms & more",
      image: "/images/products/sarsafai-others.jpg",
    imageAlt: "Other Relevant Sarsafai & Cleaning Items wholesale supply for hotels and restaurants in Nepal",
  },

  // Grocery & Kitchen Essentials (Khadhyanna) — NO PRICES
  {
    id: "khadhyanna-local-basmati",
    name: "Local Basmati Rice",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-local-basmati.jpg",
    imageAlt: "Local Basmati Rice wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-pearl-katarni-jeera",
    name: "Pearl Katarni Jeera Rice",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-pearl-katarni-jeera.jpg",
    imageAlt: "Pearl Katarni Jeera Rice wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-mangala-jeera",
    name: "Mangala Jeera Rice",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-mangala-jeera.jpg",
    imageAlt: "Mangala Jeera Rice wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-krishna-bhog-jeera",
    name: "Krishna Bhog Jeera Rice",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-krishna-bhog-jeera.jpg",
    imageAlt: "Krishna Bhog Jeera Rice wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-mahalaxmi-jeera",
    name: "Mahalaxmi Jeera Rice",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-mahalaxmi-jeera.jpg",
    imageAlt: "Mahalaxmi Jeera Rice wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-subhamuharat-jeera",
    name: "Subhamuharat Jeera Rice",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-subhamuharat-jeera.jpg",
    imageAlt: "Subhamuharat Jeera Rice wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-arpan-sonam",
    name: "Arpan Sonam Rice (20 kg)",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-arpan-sonam.jpg",
    imageAlt: "Arpan Sonam Rice (20 kg) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-lekali-jeera",
    name: "Lekali Jeera Rice",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-lekali-jeera.jpg",
    imageAlt: "Lekali Jeera Rice wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-pearl-khetipati-jeera",
    name: "Pearl Khetipati Jeera Rice",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-pearl-khetipati-jeera.jpg",
    imageAlt: "Pearl Khetipati Jeera Rice wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-mahalaxmi-longgrain",
    name: "Mahalaxmi Long Grain Rice",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-mahalaxmi-longgrain.jpg",
    imageAlt: "Mahalaxmi Long Grain Rice wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-sona-25kg",
    name: "Sona Rice (25 kg)",
    categoryId: "grocery-kitchen",
    subgroup: "Rice Varieties",
      image: "/images/products/khadhyanna-sona-25kg.jpg",
    imageAlt: "Sona Rice (25 kg) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-sunflower-abc-oil",
    name: "Sunflower ABC Oil",
    categoryId: "grocery-kitchen",
    subgroup: "Cooking Oils",
      image: "/images/products/khadhyanna-sunflower-abc-oil.jpg",
    imageAlt: "Sunflower ABC Oil wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-bhatmas-oil",
    name: "Bhatmas (Soybean) Oil",
    categoryId: "grocery-kitchen",
    subgroup: "Cooking Oils",
      image: "/images/products/khadhyanna-bhatmas-oil.jpg",
    imageAlt: "Bhatmas (Soybean) Oil wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-gyan-tori-oil",
    name: "Gyan Tori (Mustard) Oil",
    categoryId: "grocery-kitchen",
    subgroup: "Cooking Oils",
      image: "/images/products/khadhyanna-gyan-tori-oil.jpg",
    imageAlt: "Gyan Tori (Mustard) Oil wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-rato-daal",
    name: "Rato Daal (Red Lentils)",
    categoryId: "grocery-kitchen",
    subgroup: "Pulses & Lentils",
      image: "/images/products/khadhyanna-rato-daal.jpg",
    imageAlt: "Rato Daal (Red Lentils) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-kaalo-daal",
    name: "Kaalo Daal (Black Lentils)",
    categoryId: "grocery-kitchen",
    subgroup: "Pulses & Lentils",
      image: "/images/products/khadhyanna-kaalo-daal.jpg",
    imageAlt: "Kaalo Daal (Black Lentils) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-chana-geda",
    name: "Chana Geda (Chickpeas)",
    categoryId: "grocery-kitchen",
    subgroup: "Pulses & Lentils",
      image: "/images/products/khadhyanna-chana-geda.jpg",
    imageAlt: "Chana Geda (Chickpeas) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-mung-khosta",
    name: "Mung Khosta (Split Mung Beans)",
    categoryId: "grocery-kitchen",
    subgroup: "Pulses & Lentils",
      image: "/images/products/khadhyanna-mung-khosta.jpg",
    imageAlt: "Mung Khosta (Split Mung Beans) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "khadhyanna-flour-sugar-spices",
    name: "Flour, Sugar, Salt & Whole Spices",
    categoryId: "grocery-kitchen",
    subgroup: "Dry Pantry Staples",
    note: "Atta, maida, sugar & kitchen spices",
      image: "/images/products/khadhyanna-flour-sugar-spices.jpg",
    imageAlt: "Flour, Sugar, Salt & Whole Spices wholesale supply for hotels and restaurants in Nepal",
  },

  // Frozen, Dairy & Water Supplies
  {
    id: "frozen-cheese",
    name: "Cheese (Mozzarella, Cheddar & Paneer)",
    categoryId: "frozen-dairy-water",
    subgroup: "Dairy",
    note: "Pizza, sandwich & commercial kitchen cheese",
      image: "/images/products/frozen-cheese.jpg",
    imageAlt: "Cheese (Mozzarella, Cheddar & Paneer) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "frozen-cream",
    name: "Cooking & Whipping Cream",
    categoryId: "frozen-dairy-water",
    subgroup: "Dairy",
    note: "Fresh & UHT dairy cream packs",
      image: "/images/products/frozen-cream.jpg",
    imageAlt: "Cooking & Whipping Cream wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "frozen-milk",
    name: "Milk (Fresh & UHT)",
    categoryId: "frozen-dairy-water",
    subgroup: "Dairy",
    note: "Pouch & carton milk for kitchen & café use",
      image: "/images/products/frozen-milk.jpg",
    imageAlt: "Milk (Fresh & UHT) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "frozen-butter-ghee",
    name: "Butter & Ghee",
    categoryId: "frozen-dairy-water",
    subgroup: "Dairy",
    note: "Table butter, baking butter & pure ghee",
      image: "/images/products/frozen-butter-ghee.jpg",
    imageAlt: "Butter & Ghee wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "frozen-curd",
    name: "Curd / Yogurt",
    categoryId: "frozen-dairy-water",
    subgroup: "Dairy",
    note: "Bulk plain curd for restaurant kitchens",
      image: "/images/products/frozen-curd.jpg",
    imageAlt: "Curd / Yogurt wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "frozen-water",
    name: "Bottled & Jar Drinking Water",
    categoryId: "frozen-dairy-water",
    subgroup: "Water Supply",
    note: "Case packs & 20L water jars",
      image: "/images/products/frozen-water.jpg",
    imageAlt: "Bottled & Jar Drinking Water wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "frozen-kitchen-items",
    name: "Frozen Kitchen Items",
    categoryId: "frozen-dairy-water",
    subgroup: "Frozen",
    note: "French fries, green peas & cold-chain items",
      image: "/images/products/frozen-kitchen-items.jpg",
    imageAlt: "Frozen Kitchen Items wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "frozen-other-dairy",
    name: "Other Dairy & Chilled Products",
    categoryId: "frozen-dairy-water",
    subgroup: "Custom Request",
    note: "Additional dairy items arranged on order",
      image: "/images/products/frozen-other-dairy.jpg",
    imageAlt: "Other Dairy & Chilled Products wholesale supply for hotels and restaurants in Nepal",
  },

  // Vegetables & Hardy Produce
  {
    id: "veg-potato",
    name: "Potatoes (Bulk Wholesale)",
    categoryId: "vegetables-produce",
    subgroup: "Non-Perishable Produce",
    note: "Sorted commercial kitchen sack supply",
      image: "/images/products/veg-potato.jpg",
    imageAlt: "Potatoes (Bulk Wholesale) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "veg-onion",
    name: "Onions (Dry Red & Kitchen Grade)",
    categoryId: "vegetables-produce",
    subgroup: "Non-Perishable Produce",
    note: "Long-shelf-life dry storage onions",
      image: "/images/products/veg-onion.jpg",
    imageAlt: "Onions (Dry Red & Kitchen Grade) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "veg-garlic-ginger",
    name: "Garlic & Ginger",
    categoryId: "vegetables-produce",
    subgroup: "Aromatics",
    note: "Dry garlic bulbs & fresh ginger root",
      image: "/images/products/veg-garlic-ginger.jpg",
    imageAlt: "Garlic & Ginger wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "veg-root-hardy",
    name: "Carrots, Beetroot & Radish",
    categoryId: "vegetables-produce",
    subgroup: "Hardy Vegetables",
    note: "Firm root vegetables for daily kitchen prep",
      image: "/images/products/veg-root-hardy.jpg",
    imageAlt: "Carrots, Beetroot & Radish wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "veg-other-nonrotting",
    name: "Pumpkin, Squash & Non-Rotting Vegetables",
    categoryId: "vegetables-produce",
    subgroup: "Hardy Vegetables",
    note: "Additional durable produce on request",
      image: "/images/products/veg-other-nonrotting.jpg",
    imageAlt: "Pumpkin, Squash & Non-Rotting Vegetables wholesale supply for hotels and restaurants in Nepal",
  },

  // Alcohol & Bar Supplies
  {
    id: "bar-spirits",
    name: "Whisky, Vodka, Rum & Gin",
    categoryId: "alcohol-bar",
    subgroup: "Spirits",
    note: "Wholesale supply for licensed hospitality venues",
      image: "/images/products/bar-spirits.jpg",
    imageAlt: "Whisky, Vodka, Rum & Gin wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "bar-beer",
    name: "Bottled & Canned Beer",
    categoryId: "alcohol-bar",
    subgroup: "Beer",
    note: "Case quantities for hotels, bars & restaurants",
      image: "/images/products/bar-beer.jpg",
    imageAlt: "Bottled & Canned Beer wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "bar-wine",
    name: "Red, White & Sparkling Wines",
    categoryId: "alcohol-bar",
    subgroup: "Wine",
    note: "Dining & banquet wine selection",
      image: "/images/products/bar-wine.jpg",
    imageAlt: "Red, White & Sparkling Wines wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "bar-brandy-liqueurs",
    name: "Brandy & Bar Liqueurs",
    categoryId: "alcohol-bar",
    subgroup: "Spirits",
    note: "Bar & culinary preparation spirits",
      image: "/images/products/bar-brandy-liqueurs.jpg",
    imageAlt: "Brandy & Bar Liqueurs wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "bar-mixers",
    name: "Mixers, Soda, Tonic & Soft Drinks",
    categoryId: "alcohol-bar",
    subgroup: "Beverages & Mixers",
    note: "Club soda, tonic water, ginger ale & juices",
      image: "/images/products/bar-mixers.jpg",
    imageAlt: "Mixers, Soda, Tonic & Soft Drinks wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "bar-others",
    name: "Other Alcohol & Bar Supplies",
    categoryId: "alcohol-bar",
    subgroup: "Custom Request",
    note: "Additional licensed beverage items on inquiry",
      image: "/images/products/bar-others.jpg",
    imageAlt: "Other Alcohol & Bar Supplies wholesale supply for hotels and restaurants in Nepal",
  },

  // Food Packaging Supplies
  {
    id: "pkg-takeaway",
    name: "Takeaway Food Containers",
    categoryId: "food-packaging",
    subgroup: "Containers",
      image: "/images/products/pkg-takeaway.jpg",
    imageAlt: "Takeaway Food Containers wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "pkg-cups",
    name: "Paper Coffee & Beverage Cups",
    categoryId: "food-packaging",
    subgroup: "Cups & Lids",
      image: "/images/products/pkg-cups.jpg",
    imageAlt: "Paper Coffee & Beverage Cups wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "pkg-boxes",
    name: "Meal & Bakery Food Boxes",
    categoryId: "food-packaging",
    subgroup: "Boxes",
      image: "/images/products/pkg-boxes.jpg",
    imageAlt: "Meal & Bakery Food Boxes wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "pkg-foil",
    name: "Heavy-Duty Aluminium Foil & Cling Wrap",
    categoryId: "food-packaging",
    subgroup: "Kitchen Wraps",
      image: "/images/products/pkg-foil.jpg",
    imageAlt: "Heavy-Duty Aluminium Foil & Cling Wrap wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "pkg-disposable",
    name: "Disposable Plates, Bowls & Cutlery",
    categoryId: "food-packaging",
    subgroup: "Disposables",
      image: "/images/products/pkg-disposable.jpg",
    imageAlt: "Disposable Plates, Bowls & Cutlery wholesale supply for hotels and restaurants in Nepal",
  },

  // Tissue & Paper Products
  {
    id: "paper-toilet-rolls",
    name: "Toilet Tissue Rolls",
    categoryId: "tissue-paper",
    subgroup: "Washroom Paper",
      image: "/images/products/paper-toilet-rolls.jpg",
    imageAlt: "Toilet Tissue Rolls wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "paper-facial",
    name: "Facial Tissue Boxes",
    categoryId: "tissue-paper",
    subgroup: "Guest & Table",
      image: "/images/products/paper-facial.jpg",
    imageAlt: "Facial Tissue Boxes wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "paper-kitchen-rolls",
    name: "Kitchen Towel Rolls",
    categoryId: "tissue-paper",
    subgroup: "Kitchen Paper",
      image: "/images/products/paper-kitchen-rolls.jpg",
    imageAlt: "Kitchen Towel Rolls wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "paper-napkins",
    name: "Dinner & Cocktail Paper Napkins",
    categoryId: "tissue-paper",
    subgroup: "Table Service",
      image: "/images/products/paper-napkins.jpg",
    imageAlt: "Dinner & Cocktail Paper Napkins wholesale supply for hotels and restaurants in Nepal",
  },

  // Café & Bakery Supplies
  {
    id: "cafe-coffee",
    name: "Coffee Beans & Café Supplies",
    categoryId: "cafe-bakery",
    subgroup: "Coffee Bar",
      image: "/images/products/cafe-coffee.jpg",
    imageAlt: "Coffee Beans & Café Supplies wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "cafe-bakery-ingredients",
    name: "Bakery Flour, Yeast & Ingredients",
    categoryId: "cafe-bakery",
    subgroup: "Baking",
      image: "/images/products/cafe-bakery-ingredients.jpg",
    imageAlt: "Bakery Flour, Yeast & Ingredients wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "cafe-chocolate-syrups",
    name: "Baking Chocolate, Cocoa & Beverage Syrups",
    categoryId: "cafe-bakery",
    subgroup: "Flavors & Chocolate",
      image: "/images/products/cafe-chocolate-syrups.jpg",
    imageAlt: "Baking Chocolate, Cocoa & Beverage Syrups wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "cafe-baking-essentials",
    name: "Parchment Paper & Baking Essentials",
    categoryId: "cafe-bakery",
    subgroup: "Baking Prep",
      image: "/images/products/cafe-baking-essentials.jpg",
    imageAlt: "Parchment Paper & Baking Essentials wholesale supply for hotels and restaurants in Nepal",
  },

  // Laundry Supplies
  {
    id: "laundry-detergents",
    name: "Commercial Laundry Detergents",
    categoryId: "laundry-supplies",
    subgroup: "Wash Chemicals",
      image: "/images/products/laundry-detergents.jpg",
    imageAlt: "Commercial Laundry Detergents wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "laundry-softeners",
    name: "Fabric Softeners",
    categoryId: "laundry-supplies",
    subgroup: "Linen Care",
      image: "/images/products/laundry-softeners.jpg",
    imageAlt: "Fabric Softeners wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "laundry-stain-removers",
    name: "Commercial Stain Removers",
    categoryId: "laundry-supplies",
    subgroup: "Spot Treatment",
      image: "/images/products/laundry-stain-removers.jpg",
    imageAlt: "Commercial Stain Removers wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "laundry-chemicals",
    name: "Hotel Laundry & Bleaching Chemicals",
    categoryId: "laundry-supplies",
    subgroup: "Wash Chemicals",
      image: "/images/products/laundry-chemicals.jpg",
    imageAlt: "Hotel Laundry & Bleaching Chemicals wholesale supply for hotels and restaurants in Nepal",
  },

  // Hotel Guest Amenities
  {
    id: "amenities-toiletries",
    name: "Guest Room Toiletries (Shampoo, Soap & Lotion)",
    categoryId: "hotel-amenities",
    subgroup: "Room Toiletries",
      image: "/images/products/amenities-toiletries.jpg",
    imageAlt: "Guest Room Toiletries (Shampoo, Soap & Lotion) wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "amenities-kits",
    name: "Dental, Shaving & Vanity Guest Kits",
    categoryId: "hotel-amenities",
    subgroup: "Guest Essentials",
      image: "/images/products/amenities-kits.jpg",
    imageAlt: "Dental, Shaving & Vanity Guest Kits wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "amenities-slippers",
    name: "Disposable Hotel Slippers",
    categoryId: "hotel-amenities",
    subgroup: "Room Comfort",
      image: "/images/products/amenities-slippers.jpg",
    imageAlt: "Disposable Hotel Slippers wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "amenities-towels-basics",
    name: "Guest Towels (Tawal) & Room Amenities",
    categoryId: "hotel-amenities",
    subgroup: "Guest Linen",
      image: "/images/products/amenities-towels-basics.jpg",
    imageAlt: "Guest Towels (Tawal) & Room Amenities wholesale supply for hotels and restaurants in Nepal",
  },

  // Kitchen & Restaurant Essentials
  {
    id: "kitchen-tools",
    name: "Commercial Kitchen Tools & Utensils",
    categoryId: "kitchen-restaurant",
    subgroup: "Prep Equipment",
      image: "/images/products/kitchen-tools.jpg",
    imageAlt: "Commercial Kitchen Tools & Utensils wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "kitchen-storage",
    name: "Food-Grade Storage Containers & Gastronorm Pans",
    categoryId: "kitchen-restaurant",
    subgroup: "Storage",
      image: "/images/products/kitchen-storage.jpg",
    imageAlt: "Food-Grade Storage Containers & Gastronorm Pans wholesale supply for hotels and restaurants in Nepal",
  },
  {
    id: "kitchen-operational",
    name: "Restaurant Operational & Service Supplies",
    categoryId: "kitchen-restaurant",
    subgroup: "Service Line",
      image: "/images/products/kitchen-operational.jpg",
    imageAlt: "Restaurant Operational & Service Supplies wholesale supply for hotels and restaurants in Nepal",
  },

  // Other Items & Custom Sourcing
  {
    id: "other-custom-items",
    name: "Other Hospitality & Custom Procurement Items",
    categoryId: "custom-sourcing",
    subgroup: "On Request",
    note: "Share your custom list for wholesale pricing",
      image: "/images/products/other-custom-items.jpg",
    imageAlt: "Other Hospitality & Custom Procurement Items wholesale supply for hotels and restaurants in Nepal",
  },
];

export const industriesServed: Industry[] = [
  {
    id: "hotels-resorts",
    title: "Hotels & Resorts",
    description:
      "End-to-end housekeeping, guest amenities, laundry care, bar supplies, and F&B kitchen staples delivered on schedule.",
    supplyFocus: "Amenities, Sarsafai, Khadhyanna & Bar",
    image: "/images/industries/hotels-resorts.jpg",
    imageAlt: "Clean modern hotel lobby and hospitality interior in Nepal",
  },
  {
    id: "restaurants",
    title: "Restaurants",
    description:
      "Daily kitchen groceries, hardy vegetables, dairy, sanitation supplies, and dining room operational essentials from one vendor.",
    supplyFocus: "Khadhyanna, Dairy, Vegetables & Hygiene",
    image: "/images/industries/restaurants.jpg",
    imageAlt: "Modern commercial restaurant dining room prepared for service",
  },
  {
    id: "cafes-coffee-shops",
    title: "Cafés & Coffee Shops",
    description:
      "Takeaway paper cups, milk, cream, cheese, syrups, chocolate, napkins, and counter hygiene supplies tailored for café service.",
    supplyFocus: "Dairy, Coffee Supplies & Takeaway Cups",
    image: "/images/industries/cafes-coffee-shops.jpg",
    imageAlt: "Warm café counter with espresso station and takeaway cups",
  },
  {
    id: "bakeries",
    title: "Bakeries",
    description:
      "Consistent flour, sugar, butter, cream, chocolate, baking essentials, and cake or pastry packaging boxes for daily production.",
    supplyFocus: "Baking Dairy, Ingredients & Packaging",
    image: "/images/industries/bakeries.jpg",
    imageAlt: "Bright artisan bakery prep counter with baked goods and boxes",
  },
  {
    id: "catering-companies",
    title: "Catering Companies",
    description:
      "Event-ready bulk rice, oils, lentils, hardy vegetables, disposable packaging, napkins, and beverage supplies for large events.",
    supplyFocus: "Bulk Khadhyanna, Produce & Disposables",
    image: "/images/industries/catering-companies.jpg",
    imageAlt: "Organized banquet catering setup with service trays and napkins",
  },
  {
    id: "cloud-kitchens",
    title: "Cloud Kitchens",
    description:
      "Delivery-ready takeaway containers, aluminium foil, bulk cooking staples, cheese, and compact kitchen sarsafai essentials.",
    supplyFocus: "Food Packaging, Kitchen Staples & Hygiene",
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

export function getProductById(id: string): ProductItem | undefined {
  return productDirectory.find((item) => item.id === id);
}

export function getCategoryById(id: string): ProductCategory | undefined {
  return productCategories.find((cat) => cat.id === id);
}
