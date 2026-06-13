export type ProductColor = { name: string; hex: string; image?: string };
export type ProductSize = { label: string; available: boolean };

export type Product = {
  id: string;
  name: string;
  collection: string;
  collectionSlug: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  sizeGuide: { label: string; chest: string; length: string; waist: string; shoulder: string }[];
  material: string;
  packaging: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  accentColor?: string;
};

export type Collection = {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  accentColor: string;
  image: string;
  products: Product[];
};

export function getCollections(): Collection[] {
  return collections;
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getProduct(slug: string, productId: string): Product | undefined {
  const col = getCollection(slug);
  return col?.products.find((p) => p.id === productId);
}

const collections: Collection[] = [
  {
    slug: "favela-phantom",
    name: "FAVELA PHANTOM",
    subtitle: "INVISIBLE. UNSTOPPABLE.",
    description: "Inspired by the labyrinthine alleys of Rio's favelas. Dark, tactical, and unseen.",
    accentColor: "#2A2A2A",
    image: "/collections/favela-phantom.jpg",
    products: [
      {
        id: "fp-001",
        name: "Phantom Hoodie",
        collection: "FAVELA PHANTOM",
        collectionSlug: "favela-phantom",
        price: 189,
        originalPrice: 240,
        description: "A tactical darkwear hoodie with concealed pockets and reflective KAIZO branding. Built for those who move unseen through the urban jungle.",
        features: ["Concealed zip pockets", "Adjustable carbon-fiber drawstrings", "Reflective KAIZO print", "Articulated elbow panels", "Mesh-lined hood", "Anti-pill fleece"],
        colors: [{ name: "Void Black", hex: "#000000" }, { name: "Phantom Grey", hex: "#2A2A2A" }, { name: "Midnight", hex: "#0A0A2E" }],
        sizes: [
          { label: "XS", available: true }, { label: "S", available: true }, { label: "M", available: true },
          { label: "L", available: true }, { label: "XL", available: true }, { label: "2XL", available: false },
        ],
        sizeGuide: [
          { label: "XS", chest: "34-36", length: "26", waist: "28-30", shoulder: "17" },
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "85% Organic Cotton, 15% Polyester with carbon-fiber reinforced threading",
        packaging: "Black matte box with embossed KAIZO logo. Includes authenticity card and branded dust bag.",
        rating: 4.8,
        reviewCount: 124,
        tags: ["tactical", "darkwear", "essentials"],
        images: ["/products/fp-hoodie-1.jpg", "/products/fp-hoodie-2.jpg", "/products/fp-hoodie-3.jpg"],
      },
      {
        id: "fp-002",
        name: "Phantom Cargo",
        collection: "FAVELA PHANTOM",
        collectionSlug: "favela-phantom",
        price: 169,
        originalPrice: 210,
        description: "Technical cargo pants with modular pocket system and articulated knees. The urban operator's choice.",
        features: ["Modular magnetic pockets", "Articulated knees", "Adjustable hem tabs", "D-ring hardware", "Reinforced stitching", "Water-resistant finish"],
        colors: [{ name: "Void Black", hex: "#000000" }, { name: "Phantom Grey", hex: "#2A2A2A" }, { name: "Olive Drab", hex: "#4A5D23" }],
        sizes: [
          { label: "XS", available: true }, { label: "S", available: true }, { label: "M", available: true },
          { label: "L", available: true }, { label: "XL", available: true }, { label: "2XL", available: true },
        ],
        sizeGuide: [
          { label: "XS", chest: "34-36", length: "26", waist: "28-30", shoulder: "17" },
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "78% Nylon, 22% Spandex with DWR water-resistant coating",
        packaging: "Black matte box with embossed KAIZO logo. Includes authenticity card and branded dust bag.",
        rating: 4.7,
        reviewCount: 89,
        tags: ["tactical", "cargo", "technical"],
        images: ["/products/fp-cargo-1.jpg", "/products/fp-cargo-2.jpg", "/products/fp-cargo-3.jpg"],
      },
    ],
  },
  {
    slug: "jaguar-spirit",
    name: "JAGUAR SPIRIT",
    subtitle: "WILD. FREE. UNTAMED.",
    description: "Channeling the fierce spirit of the Brazilian jaguar. Savage elegance meets streetwear.",
    accentColor: "#D4A017",
    image: "/collections/jaguar-spirit.jpg",
    products: [
      {
        id: "js-001",
        name: "Jaguar Varsity Jacket",
        collection: "JAGUAR SPIRIT",
        collectionSlug: "jaguar-spirit",
        price: 349,
        description: "Premium wool varsity jacket with jaguar-patterned sleeves and gold metallic accents. A statement piece that commands respect.",
        features: ["Wool body with faux leather sleeves", "Jaguar print embroidery", "Gold KAIZO snap buttons", "Satin interior lining", "Ribbed cuffs and hem", "Interior security pocket"],
        colors: [{ name: "Void Black", hex: "#000000" }, { name: "Gold", hex: "#D4A017" }, { name: "Verde Eterno", hex: "#1A6B2E" }],
        sizes: [
          { label: "S", available: true }, { label: "M", available: true }, { label: "L", available: true },
          { label: "XL", available: true }, { label: "2XL", available: false },
        ],
        sizeGuide: [
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "100% Wool body, 100% Polyurethane leather sleeves, Polyester satin lining",
        packaging: "Premium rigid box with gold foil KAIZO branding. Includes garment bag, authenticity card, and jaguar pin.",
        rating: 4.9,
        reviewCount: 67,
        tags: ["premium", "varsity", "statement"],
        images: ["/products/js-jacket-1.jpg", "/products/js-jacket-2.jpg", "/products/js-jacket-3.jpg"],
      },
    ],
  },
  {
    slug: "samba-warrior",
    name: "SAMBA WARRIOR",
    subtitle: "RHYTHM. POWER. RESISTANCE.",
    description: "Where Brazilian martial arts meet street culture. Movement as weapon.",
    accentColor: "#7FBF3F",
    image: "/collections/samba-warrior.jpg",
    products: [
      {
        id: "sw-001",
        name: "Warrior Track Jacket",
        collection: "SAMBA WARRIOR",
        collectionSlug: "samba-warrior",
        price: 199,
        description: "Inspired by capoeira silks and track culture. Lightweight, flexible, and built for movement.",
        features: ["Lightweight ripstop fabric", "Full-zip with KAIZO pull", "Stand collar with hood", "Zippered pockets", "KAIZO stripe detail", "Breathable mesh lining"],
        colors: [{ name: "Kaizo Green", hex: "#7FBF3F" }, { name: "Void Black", hex: "#000000" }, { name: "White", hex: "#FFFFFF" }],
        sizes: [
          { label: "XS", available: true }, { label: "S", available: true }, { label: "M", available: true },
          { label: "L", available: true }, { label: "XL", available: true }, { label: "2XL", available: true },
        ],
        sizeGuide: [
          { label: "XS", chest: "34-36", length: "26", waist: "28-30", shoulder: "17" },
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "100% Polyester ripstop with DWR finish, Polyester mesh lining",
        packaging: "Black matte box with green foil KAIZO branding. Includes authenticity card and collectible pin.",
        rating: 4.6,
        reviewCount: 143,
        tags: ["active", "track", "capoeira"],
        images: ["/products/sw-track-1.jpg", "/products/sw-track-2.jpg", "/products/sw-track-3.jpg"],
      },
      {
        id: "sw-002",
        name: "Warrior Joggers",
        collection: "SAMBA WARRIOR",
        collectionSlug: "samba-warrior",
        price: 139,
        description: "Performance joggers with capoeira-inspired side slits and KAIZO stripe detailing.",
        features: ["Elastic waist with drawstring", "Side stripe detail", "Zippered pockets", "Articulated knees", "Tapered leg", "Moisture-wicking fabric"],
        colors: [{ name: "Kaizo Green", hex: "#7FBF3F" }, { name: "Void Black", hex: "#000000" }],
        sizes: [
          { label: "XS", available: true }, { label: "S", available: true }, { label: "M", available: true },
          { label: "L", available: true }, { label: "XL", available: true }, { label: "2XL", available: true },
        ],
        sizeGuide: [
          { label: "XS", chest: "34-36", length: "26", waist: "28-30", shoulder: "17" },
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "92% Polyester, 8% Elastane with moisture-wicking treatment",
        packaging: "Black matte box with green foil KAIZO branding.",
        rating: 4.5,
        reviewCount: 98,
        tags: ["active", "joggers", "performance"],
        images: ["/products/sw-joggers-1.jpg", "/products/sw-joggers-2.jpg", "/products/sw-joggers-3.jpg"],
      },
    ],
  },
  {
    slug: "copacabana-night",
    name: "COPACABANA NIGHT",
    subtitle: "NEON. HAZE. DESIRE.",
    description: "Rio's iconic shoreline after dark. Where the city lights meet the ocean breeze.",
    accentColor: "#2E5FA3",
    image: "/collections/copacabana-night.jpg",
    products: [
      {
        id: "cn-001",
        name: "Copacabana Bomber",
        collection: "COPACABANA NIGHT",
        collectionSlug: "copacabana-night",
        price: 279,
        description: "A sleek satin bomber inspired by the neon-lit nights of Copacabana Beach. Ocean blue with subtle wave patterns.",
        features: ["Satin shell with wave jacquard", "Ribbed cuffs, collar, and hem", "YKK zippered closure", "Interior pocket", "Embroidered KAIZO script", "Contrast lining"],
        colors: [{ name: "Ocean Blue", hex: "#2E5FA3" }, { name: "Void Black", hex: "#000000" }, { name: "Night Silver", hex: "#C0C0C0" }],
        sizes: [
          { label: "XS", available: true }, { label: "S", available: true }, { label: "M", available: true },
          { label: "L", available: true }, { label: "XL", available: true }, { label: "2XL", available: false },
        ],
        sizeGuide: [
          { label: "XS", chest: "34-36", length: "26", waist: "28-30", shoulder: "17" },
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "100% Polyester satin shell, 100% Viscose lining",
        packaging: "Premium rigid box with metallic blue foil KAIZO branding. Includes garment bag and authenticity card.",
        rating: 4.7,
        reviewCount: 56,
        tags: ["premium", "bomber", "nightlife"],
        images: ["/products/cn-bomber-1.jpg", "/products/cn-bomber-2.jpg", "/products/cn-bomber-3.jpg"],
      },
      {
        id: "cn-002",
        name: "Neon Nights Tee",
        collection: "COPACABANA NIGHT",
        collectionSlug: "copacabana-night",
        price: 59,
        description: "Premium heavyweight tee with reflective Copacabana wave graphic. Glows under UV light.",
        features: ["280gsm heavyweight cotton", "Reflective screen print", "UV reactive ink detail", "Ribbed crew neck", "Drop shoulder cut", "Pre-shrunk fabric"],
        colors: [{ name: "Ocean Blue", hex: "#2E5FA3" }, { name: "Void Black", hex: "#000000" }, { name: "White", hex: "#FFFFFF" }],
        sizes: [
          { label: "XS", available: true }, { label: "S", available: true }, { label: "M", available: true },
          { label: "L", available: true }, { label: "XL", available: true }, { label: "2XL", available: true },
        ],
        sizeGuide: [
          { label: "XS", chest: "34-36", length: "26", waist: "28-30", shoulder: "17" },
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "100% Organic Ring-Spun Cotton, 280gsm",
        packaging: "Black matte box with blue foil KAIZO branding.",
        rating: 4.4,
        reviewCount: 211,
        tags: ["essential", "graphic", "tees"],
        images: ["/products/cn-tee-1.jpg", "/products/cn-tee-2.jpg", "/products/cn-tee-3.jpg"],
      },
    ],
  },
  {
    slug: "rio-ronin",
    name: "RIO RONIN",
    subtitle: "HONOR. CHAOS. REDEMPTION.",
    description: "A masterless warrior wandering the streets of Rio. Samurai soul, Brazilian heart.",
    accentColor: "#8B1A1A",
    image: "/collections/rio-ronin.jpg",
    products: [
      {
        id: "rr-001",
        name: "Ronin Kimono Jacket",
        collection: "RIO RONIN",
        collectionSlug: "rio-ronin",
        price: 299,
        description: "A fusion of traditional Japanese kimono and Brazilian streetwear. Hand-finished with embroidered samurai motifs.",
        features: ["Silk-blend fabric", "Hand-embroidered dragon motif", "Obi-style belt", "Wide flowing sleeves", "Hidden interior pockets", "Gold KAIZO crest"],
        colors: [{ name: "Blood Red", hex: "#8B1A1A" }, { name: "Void Black", hex: "#000000" }, { name: "Verde Eterno", hex: "#1A6B2E" }],
        sizes: [
          { label: "S", available: true }, { label: "M", available: true }, { label: "L", available: true },
          { label: "XL", available: true }, { label: "2XL", available: true },
        ],
        sizeGuide: [
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "70% Silk, 30% Viscose blend with metallic thread embroidery",
        packaging: "Premium wooden crate-style box with branded kanji stamp. Includes silk garment bag, authenticity card, and Ronin pin.",
        rating: 4.9,
        reviewCount: 42,
        tags: ["premium", "kimono", "limited"],
        images: ["/products/rr-kimono-1.jpg", "/products/rr-kimono-2.jpg", "/products/rr-kimono-3.jpg"],
      },
      {
        id: "rr-002",
        name: "Ronin Wide-Leg Pants",
        collection: "RIO RONIN",
        collectionSlug: "rio-ronin",
        price: 179,
        description: "Wide-leg pants inspired by hakama and Brazilian street culture. Effortless movement meets urban edge.",
        features: ["Wide-leg silhouette", "Pleated front", "Side welt pockets", "Back button pockets", "Adjustable waist tabs", "KAIZO branded buttons"],
        colors: [{ name: "Void Black", hex: "#000000" }, { name: "Blood Red", hex: "#8B1A1A" }],
        sizes: [
          { label: "XS", available: true }, { label: "S", available: true }, { label: "M", available: true },
          { label: "L", available: true }, { label: "XL", available: true }, { label: "2XL", available: false },
        ],
        sizeGuide: [
          { label: "XS", chest: "34-36", length: "26", waist: "28-30", shoulder: "17" },
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "100% Cotton twill with garment-dyed finish",
        packaging: "Black matte box with red foil KAIZO branding.",
        rating: 4.6,
        reviewCount: 78,
        tags: ["bottoms", "hakama", "wide-leg"],
        images: ["/products/rr-pants-1.jpg", "/products/rr-pants-2.jpg", "/products/rr-pants-3.jpg"],
      },
    ],
  },
  {
    slug: "verde-eterno",
    name: "VERDE ETERNO",
    subtitle: "ETERNAL GREEN. ETERNAL LIFE.",
    description: "Inspired by the Amazon rainforest and Brazil's lush landscapes. The pulse of the earth.",
    accentColor: "#1A6B2E",
    image: "/collections/verde-eterno.jpg",
    products: [
      {
        id: "ve-001",
        name: "Amazon Cargo Pants",
        collection: "VERDE ETERNO",
        collectionSlug: "verde-eterno",
        price: 159,
        description: "Utility cargo pants inspired by the Amazon. Multiple pockets for the modern explorer.",
        features: ["6-pocket cargo system", "Cargo straps with buckle", "Reinforced knees", "Adjustable ankle cuffs", "Organic cotton blend", "Eco-friendly dyes"],
        colors: [{ name: "Verde Eterno", hex: "#1A6B2E" }, { name: "Void Black", hex: "#000000" }, { name: "Olive Drab", hex: "#4A5D23" }],
        sizes: [
          { label: "XS", available: true }, { label: "S", available: true }, { label: "M", available: true },
          { label: "L", available: true }, { label: "XL", available: true }, { label: "2XL", available: true },
        ],
        sizeGuide: [
          { label: "XS", chest: "34-36", length: "26", waist: "28-30", shoulder: "17" },
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "100% Organic Cotton twill with eco-friendly dye process",
        packaging: "Recyclable kraft box with green foil KAIZO branding. Includes seed paper card you can plant.",
        rating: 4.7,
        reviewCount: 92,
        tags: ["sustainable", "cargo", "utility"],
        images: ["/products/ve-cargo-1.jpg", "/products/ve-cargo-2.jpg", "/products/ve-cargo-3.jpg"],
      },
      {
        id: "ve-002",
        name: "Eterno Hoodie",
        collection: "VERDE ETERNO",
        collectionSlug: "verde-eterno",
        price: 179,
        description: "Sustainable hoodie made from recycled materials. Amazon leaf motif embroidered on sleeve.",
        features: ["Recycled polyester fleece", "Leaf embroidery detail", "Kangaroo pocket with hidden zip", "Adjustable drawstring hood", "Ribbed cuffs and hem", "Anti-microbial finish"],
        colors: [{ name: "Verde Eterno", hex: "#1A6B2E" }, { name: "Void Black", hex: "#000000" }, { name: "Earth Brown", hex: "#5D4037" }],
        sizes: [
          { label: "XS", available: true }, { label: "S", available: true }, { label: "M", available: true },
          { label: "L", available: true }, { label: "XL", available: true }, { label: "2XL", available: true },
        ],
        sizeGuide: [
          { label: "XS", chest: "34-36", length: "26", waist: "28-30", shoulder: "17" },
          { label: "S", chest: "36-38", length: "27", waist: "30-32", shoulder: "18" },
          { label: "M", chest: "38-40", length: "28", waist: "32-34", shoulder: "19" },
          { label: "L", chest: "40-42", length: "29", waist: "34-36", shoulder: "20" },
          { label: "XL", chest: "42-44", length: "30", waist: "36-38", shoulder: "21" },
          { label: "2XL", chest: "44-46", length: "31", waist: "38-40", shoulder: "22" },
        ],
        material: "100% Recycled Polyester fleece, GRS Certified",
        packaging: "Recyclable kraft box with green foil KAIZO branding. Includes seed paper card you can plant.",
        rating: 4.5,
        reviewCount: 67,
        tags: ["sustainable", "essentials", "eco"],
        images: ["/products/ve-hoodie-1.jpg", "/products/ve-hoodie-2.jpg", "/products/ve-hoodie-3.jpg"],
      },
    ],
  },
];
