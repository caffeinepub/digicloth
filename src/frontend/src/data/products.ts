export interface Product {
  id: string;
  name: string;
  category: "Women" | "Men" | "Accessories";
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  sizes: string[];
  colors: string[];
  rating: number;
  reviews: number;
  stock: number;
  badge?: string;
  description: string;
  details: string;
  materials: string;
  shipping: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Linen Structured Blazer",
    category: "Women",
    price: 189,
    originalPrice: 249,
    image: "/assets/generated/product-womens-blazer.dim_600x750.jpg",
    images: [
      "/assets/generated/product-womens-blazer.dim_600x750.jpg",
      "/assets/generated/product-womens-blazer.dim_600x750.jpg",
      "/assets/generated/product-womens-blazer.dim_600x750.jpg",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Beige", "Black"],
    rating: 4.8,
    reviews: 124,
    stock: 15,
    badge: "New",
    description:
      "Elevated craftsmanship meets modern silhouette in this refined linen blazer. Tailored for confident dressing, it transitions effortlessly from boardroom to evening out.",
    details:
      "Structured single-breasted silhouette with notched lapels. Welt pockets and a back vent for modern functionality. Fully lined for a polished finish.",
    materials: "78% Linen, 22% Cotton. Dry clean recommended. Do not bleach.",
    shipping:
      "Free standard shipping on orders over $150. Express delivery available.",
    featured: true,
  },
  {
    id: "2",
    name: "Slim Charcoal Suit Jacket",
    category: "Men",
    price: 299,
    originalPrice: 399,
    image: "/assets/generated/product-mens-suit.dim_600x750.jpg",
    images: [
      "/assets/generated/product-mens-suit.dim_600x750.jpg",
      "/assets/generated/product-mens-suit.dim_600x750.jpg",
      "/assets/generated/product-mens-suit.dim_600x750.jpg",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Charcoal", "Navy", "Black"],
    rating: 4.7,
    reviews: 89,
    stock: 12,
    badge: "Sale",
    description:
      "A cornerstone of every well-dressed man's wardrobe. This slim-cut charcoal jacket is precision-tailored from premium Italian wool-blend fabric, offering impeccable drape and structure.",
    details:
      "Two-button closure with slim lapels. Four-button surgeon cuffs. Functional chest and hip pockets. Fully canvassed construction.",
    materials:
      "85% Wool, 15% Polyester. Dry clean only. Store on a structured hanger.",
    shipping:
      "Free standard shipping on orders over $150. Express delivery available.",
    featured: true,
  },
  {
    id: "3",
    name: "Pleated Midi Dress",
    category: "Women",
    price: 159,
    image: "/assets/generated/product-womens-dress.dim_600x750.jpg",
    images: [
      "/assets/generated/product-womens-dress.dim_600x750.jpg",
      "/assets/generated/product-womens-dress.dim_600x750.jpg",
      "/assets/generated/product-womens-dress.dim_600x750.jpg",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Blush", "Sage", "Navy"],
    rating: 4.6,
    reviews: 201,
    stock: 22,
    description:
      "Fluid pleated fabric cascades into a graceful midi length, making this dress a versatile staple for any occasion. A subtle V-neckline and cinched waist define an effortlessly feminine silhouette.",
    details:
      "V-neck with side zip closure. Pleated skirt with midi length. Lined bodice for comfort and structure. Invisible back zip.",
    materials:
      "100% Crepe de Chine Polyester. Hand wash cold or dry clean. Iron on low heat.",
    shipping:
      "Free standard shipping on orders over $150. Express delivery available.",
    featured: true,
  },
  {
    id: "4",
    name: "Structured Leather Tote",
    category: "Accessories",
    price: 229,
    image: "/assets/generated/product-leather-bag.dim_600x750.jpg",
    images: [
      "/assets/generated/product-leather-bag.dim_600x750.jpg",
      "/assets/generated/product-leather-bag.dim_600x750.jpg",
      "/assets/generated/product-leather-bag.dim_600x750.jpg",
    ],
    sizes: ["One Size"],
    colors: ["Tan", "Black", "Burgundy"],
    rating: 4.9,
    reviews: 312,
    stock: 8,
    badge: "Bestseller",
    description:
      "Crafted from full-grain Italian leather, this structured tote combines sophisticated aesthetics with everyday practicality. Interior organisation keeps your essentials perfectly in place.",
    details:
      "Full-grain leather exterior. Zip closure with gold-tone hardware. Interior zip pocket and two slip pockets. Detachable leather wristlet.",
    materials:
      "Full-grain Italian leather, cotton canvas lining. Clean with a damp cloth and leather conditioner.",
    shipping:
      "Free standard shipping on orders over $150. Insured shipping for accessories.",
    featured: true,
  },
  {
    id: "5",
    name: "Merino Wool Knit Sweater",
    category: "Men",
    price: 139,
    image: "/assets/generated/product-mens-knit.dim_600x750.jpg",
    images: [
      "/assets/generated/product-mens-knit.dim_600x750.jpg",
      "/assets/generated/product-mens-knit.dim_600x750.jpg",
      "/assets/generated/product-mens-knit.dim_600x750.jpg",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Camel", "Oatmeal", "Slate", "Forest"],
    rating: 4.8,
    reviews: 167,
    stock: 20,
    description:
      "Woven from 100% extra-fine Merino wool, this relaxed crew-neck knit offers exceptional softness and natural temperature regulation. A refined casual essential for the modern wardrobe.",
    details:
      "Crew neck with ribbed collar, cuffs and hem. Relaxed fit. Side seam detail. Suitable for layering.",
    materials:
      "100% Extra-fine Merino Wool. Machine wash wool cycle, cold. Lay flat to dry.",
    shipping:
      "Free standard shipping on orders over $150. Express delivery available.",
    featured: true,
  },
  {
    id: "6",
    name: "Wide-Leg Tailored Trousers",
    category: "Women",
    price: 149,
    image: "/assets/generated/product-womens-trousers.dim_600x750.jpg",
    images: [
      "/assets/generated/product-womens-trousers.dim_600x750.jpg",
      "/assets/generated/product-womens-trousers.dim_600x750.jpg",
      "/assets/generated/product-womens-trousers.dim_600x750.jpg",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Camel", "Black"],
    rating: 4.5,
    reviews: 93,
    stock: 18,
    description:
      "These high-rise wide-leg trousers are cut from a luxurious crepe fabric, offering a clean, elevated look that moves beautifully. A modern essential for power dressing.",
    details:
      "High-rise waistband with belt loops. Side zip closure. Wide-leg silhouette with pressed creases. Front and back pockets.",
    materials:
      "72% Viscose, 28% Polyester. Dry clean recommended. Iron on medium heat.",
    shipping:
      "Free standard shipping on orders over $150. Express delivery available.",
    featured: false,
  },
  {
    id: "7",
    name: "Slim Navy Chinos",
    category: "Men",
    price: 119,
    image: "/assets/generated/product-mens-chinos.dim_600x750.jpg",
    images: [
      "/assets/generated/product-mens-chinos.dim_600x750.jpg",
      "/assets/generated/product-mens-chinos.dim_600x750.jpg",
      "/assets/generated/product-mens-chinos.dim_600x750.jpg",
    ],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Navy", "Stone", "Olive", "Black"],
    rating: 4.4,
    reviews: 148,
    stock: 25,
    description:
      "The definitive slim chino crafted from a stretch-cotton blend for all-day comfort and a refined aesthetic. Pairs seamlessly with everything from a blazer to a casual tee.",
    details:
      "Slim fit with mid-rise waistband. Belt loops and zip fly. Four-pocket styling. Slight stretch for comfort. Tapered leg.",
    materials:
      "97% Cotton, 3% Elastane. Machine wash cold. Tumble dry low. Iron on medium heat.",
    shipping:
      "Free standard shipping on orders over $150. Express delivery available.",
    featured: false,
  },
  {
    id: "8",
    name: "Silk Jacquard Scarf",
    category: "Accessories",
    price: 89,
    image: "/assets/generated/product-silk-scarf.dim_600x750.jpg",
    images: [
      "/assets/generated/product-silk-scarf.dim_600x750.jpg",
      "/assets/generated/product-silk-scarf.dim_600x750.jpg",
      "/assets/generated/product-silk-scarf.dim_600x750.jpg",
    ],
    sizes: ["One Size"],
    colors: ["Navy", "Burgundy", "Sage"],
    rating: 4.7,
    reviews: 75,
    stock: 30,
    description:
      "A luxurious 100% pure silk scarf featuring an intricate jacquard pattern. An instantly elevating finishing touch that works as a neck scarf, hair accessory or bag charm.",
    details:
      "90cm x 90cm square. Hand-rolled edges. Jacquard woven design. Branded corner detail. Comes in a gift box.",
    materials: "100% Pure Silk. Dry clean only. Store folded in tissue paper.",
    shipping:
      "Free standard shipping on orders over $150. Insured shipping for accessories.",
    featured: false,
  },
  {
    id: "9",
    name: "Cashmere Turtleneck",
    category: "Women",
    price: 219,
    originalPrice: 279,
    image: "/assets/generated/product-cashmere-turtleneck.dim_600x750.jpg",
    images: [
      "/assets/generated/product-cashmere-turtleneck.dim_600x750.jpg",
      "/assets/generated/product-cashmere-turtleneck.dim_600x750.jpg",
      "/assets/generated/product-cashmere-turtleneck.dim_600x750.jpg",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Camel", "Ivory", "Charcoal", "Blush"],
    rating: 4.9,
    reviews: 287,
    stock: 10,
    badge: "Bestseller",
    description:
      "Indulge in unparalleled softness with our Grade-A Mongolian cashmere turtleneck. The relaxed, oversized fit and ribbed detail create an effortlessly luxurious everyday look.",
    details:
      "Oversized fit with ribbed turtleneck, cuffs and hem. Dropped shoulder seam. Refined raw-edge detail at hem. Ethically sourced cashmere.",
    materials:
      "100% Grade-A Mongolian Cashmere. Hand wash cold or dry clean. Lay flat to dry. Store folded.",
    shipping:
      "Free standard shipping on orders over $150. Express delivery available.",
    featured: true,
  },
  {
    id: "10",
    name: "Leather Trim Sneakers",
    category: "Accessories",
    price: 179,
    image: "/assets/generated/product-sneakers.dim_600x750.jpg",
    images: [
      "/assets/generated/product-sneakers.dim_600x750.jpg",
      "/assets/generated/product-sneakers.dim_600x750.jpg",
      "/assets/generated/product-sneakers.dim_600x750.jpg",
    ],
    sizes: ["36", "37", "38", "39", "40", "41", "42"],
    colors: ["White", "Black", "Tan"],
    rating: 4.6,
    reviews: 143,
    stock: 16,
    description:
      "Minimalist leather sneakers that blur the line between sport and luxury. Premium calfskin leather uppers with a clean silhouette and cushioned footbed for all-day wearability.",
    details:
      "Calfskin leather upper. Cushioned insole. Vulcanized rubber sole. Metal eyelet lacing. Subtle logo embossing on tongue.",
    materials:
      "Upper: 100% Calfskin Leather. Lining: Textile. Sole: Rubber. Wipe clean with a damp cloth.",
    shipping:
      "Free standard shipping on orders over $150. Express delivery available.",
    featured: false,
  },
  {
    id: "11",
    name: "Slim Dress Shirt",
    category: "Men",
    price: 109,
    image: "/assets/generated/product-mens-shirt.dim_600x750.jpg",
    images: [
      "/assets/generated/product-mens-shirt.dim_600x750.jpg",
      "/assets/generated/product-mens-shirt.dim_600x750.jpg",
      "/assets/generated/product-mens-shirt.dim_600x750.jpg",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Light Blue", "Ecru"],
    rating: 4.5,
    reviews: 198,
    stock: 30,
    description:
      "The foundation of a polished wardrobe. Crafted from premium two-ply poplin cotton, this slim-fit dress shirt offers superior breathability and a crisp, lasting finish.",
    details:
      "Spread collar. French placket with mother-of-pearl buttons. Slim fit. Side seam gusset for comfort. Single-button cuffs.",
    materials:
      "100% Two-ply Egyptian Cotton Poplin. Machine wash cold. Do not tumble dry. Iron while slightly damp.",
    shipping:
      "Free standard shipping on orders over $150. Express delivery available.",
    featured: false,
  },
  {
    id: "12",
    name: "Oversized Cashmere Coat",
    category: "Women",
    price: 489,
    originalPrice: 599,
    image: "/assets/generated/product-cashmere-turtleneck.dim_600x750.jpg",
    images: [
      "/assets/generated/product-cashmere-turtleneck.dim_600x750.jpg",
      "/assets/generated/product-cashmere-turtleneck.dim_600x750.jpg",
      "/assets/generated/product-cashmere-turtleneck.dim_600x750.jpg",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: ["Camel", "Ecru", "Black"],
    rating: 4.9,
    reviews: 52,
    stock: 5,
    badge: "Limited",
    description:
      "The ultimate luxury outerwear investment. This sweeping cashmere coat is constructed in an oversized silhouette with a timeless single-breasted design, crafted to last decades.",
    details:
      "Single-breasted with concealed press-stud closure. Two side pockets. Fully silk-lined. Oversized fit — size down for a more tailored look.",
    materials: "100% Pure Cashmere. Dry clean only. Store on a padded hanger.",
    shipping:
      "Free standard shipping on orders over $150. White-glove delivery available.",
    featured: true,
  },
];

export const getFeaturedProducts = () => products.filter((p) => p.featured);
export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getProductsByCategory = (cat: string) =>
  products.filter((p) => p.category === cat);
export const getRelatedProducts = (id: string, count = 4) =>
  products.filter((p) => p.id !== id).slice(0, count);
