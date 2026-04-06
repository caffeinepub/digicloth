import {
  ChevronDown,
  ChevronUp,
  Heart,
  RotateCcw,
  Share2,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ColorSwatch } from "../components/ColorSwatch";
import { Layout } from "../components/Layout";
import { ProductCard } from "../components/ProductCard";
import { SizeSelector } from "../components/SizeSelector";
import { StarRating } from "../components/StarRating";
import { useApp } from "../context/AppContext";
import { getProductById, getRelatedProducts, products } from "../data/products";
import { Link, useParams } from "../router";

const MOCK_REVIEWS = [
  {
    name: "Catherine B.",
    date: "March 2026",
    rating: 5,
    text: "Absolutely stunning quality. The fabric feels incredibly luxurious and the fit is exactly as described. I've worn this to three events and received compliments every time.",
  },
  {
    name: "David R.",
    date: "February 2026",
    rating: 5,
    text: "This exceeded my already high expectations. The construction is impeccable — you can feel the quality in every seam. Worth every penny and then some.",
  },
  {
    name: "Amelia T.",
    date: "January 2026",
    rating: 4,
    text: "Beautiful piece. The sizing runs slightly large so I'd recommend going one size down, but the quality is exceptional and delivery was very fast.",
  },
];

const RATING_BREAKDOWN = [
  { stars: 5, pct: 70 },
  { stars: 4, pct: 20 },
  { stars: 3, pct: 7 },
  { stars: 2, pct: 2 },
  { stars: 1, pct: 1 },
];

export default function ProductDetailPage() {
  const { id } = useParams();

  const { addToCart, wishlist, toggleWishlist } = useApp();

  const product = getProductById(id || "");
  const related = getRelatedProducts(id || "", 4);

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(
    "description",
  );

  if (!product) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <h1 className="font-playfair text-3xl font-bold text-charcoal mb-4">
            Product not found
          </h1>
          <Link
            to="/products"
            className="btn-gold px-6 py-3 rounded-full font-jakarta font-semibold"
          >
            Back to Products
          </Link>
        </div>
      </Layout>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = async () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    setAddingToCart(true);
    await new Promise((r) => setTimeout(r, 600));
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setAddingToCart(false);
    setAddedToCart(true);
    toast.success(`${product.name} added to cart!`);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const toggleSection = (s: string) =>
    setExpandedSection((prev) => (prev === s ? null : s));

  const ACCORDION_SECTIONS = [
    { key: "description", label: "Description", content: product.details },
    { key: "materials", label: "Materials & Care", content: product.materials },
    { key: "shipping", label: "Shipping & Returns", content: product.shipping },
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm font-jakarta text-gray-400 mb-8">
          <Link to="/" className="hover:text-gold transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/products?category=${product.category}`}
            className="hover:text-gold transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 mb-16">
          {/* LEFT: Images */}
          <div>
            <div className="rounded-2xl overflow-hidden bg-cream aspect-[3/4] relative mb-4">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover img-zoom"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-gold text-white text-xs font-semibold font-jakarta px-3 py-1.5 rounded-full uppercase tracking-wide">
                  {product.badge}
                </span>
              )}
              <p className="absolute bottom-3 right-3 text-xs text-white/70 font-jakarta bg-black/30 px-2 py-1 rounded-full">
                Hover to zoom
              </p>
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-24 h-24 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                    activeImage === i
                      ? "border-gold"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                  data-ocid={`product.thumbnail.${i + 1}`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Details */}
          <div className="py-2">
            <span className="inline-block bg-cream-dark text-gray-500 text-xs font-jakarta uppercase tracking-widest px-3 py-1 rounded-full mb-4">
              {product.category}
            </span>
            <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-charcoal mb-3 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <StarRating
                rating={product.rating}
                reviews={product.reviews}
                size="md"
              />
              <button className="text-xs text-gray-400 hover:text-gold font-jakarta transition-colors">
                Write a review
              </button>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-bold text-gold font-jakarta">
                ${product.price}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through font-jakarta">
                    ${product.originalPrice}
                  </span>
                  <span className="text-sm font-semibold text-green-600 font-jakarta bg-green-50 px-2 py-0.5 rounded-full">
                    Save ${product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            <p className="text-gray-600 font-jakarta leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Color */}
            <div className="mb-5">
              <p className="text-sm font-semibold font-jakarta text-charcoal mb-2">
                Select Color: <span className="text-gold">{selectedColor}</span>
              </p>
              <ColorSwatch
                colors={product.colors}
                selected={selectedColor}
                onSelect={setSelectedColor}
              />
            </div>

            {/* Size */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold font-jakarta text-charcoal">
                  Select Size: <span className="text-gold">{selectedSize}</span>
                </p>
                <button className="text-xs text-gold hover:underline font-jakarta">
                  Size Guide
                </button>
              </div>
              <SizeSelector
                sizes={product.sizes}
                selected={selectedSize}
                onSelect={setSelectedSize}
              />
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-semibold font-jakarta text-charcoal mb-2">
                Quantity
              </p>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-4 py-2.5 hover:bg-cream transition-colors font-jakarta font-bold text-gray-600"
                    data-ocid="product.quantity.minus"
                  >
                    −
                  </button>
                  <span className="px-5 py-2.5 font-semibold font-jakarta text-charcoal border-x border-gray-200">
                    {quantity}
                  </span>
                  <button
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock, q + 1))
                    }
                    className="px-4 py-2.5 hover:bg-cream transition-colors font-jakarta font-bold text-gray-600"
                    data-ocid="product.quantity.plus"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-gray-400 font-jakarta">
                  {product.stock} in stock
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className={`flex-1 py-4 rounded-2xl font-semibold font-jakarta text-sm transition-all duration-200 ${
                  addedToCart
                    ? "bg-green-500 text-white"
                    : addingToCart
                      ? "bg-gold/60 text-white cursor-wait"
                      : "btn-gold"
                }`}
                data-ocid="product.add_to_cart.primary_button"
              >
                {addingToCart ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg
                      className="animate-spin w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="white"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="white"
                        d="M4 12a8 8 0 018-8v8H4z"
                      />
                    </svg>
                    Adding...
                  </span>
                ) : addedToCart ? (
                  <span className="flex items-center justify-center gap-2">
                    ✓ Added to Cart!
                  </span>
                ) : (
                  "Add to Cart"
                )}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`px-5 py-4 rounded-2xl border-2 font-jakarta font-semibold text-sm transition-all duration-200 ${
                  isWishlisted
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-gray-200 text-gray-500 hover:border-gold hover:text-gold"
                }`}
                data-ocid="product.wishlist.secondary_button"
              >
                <Heart
                  className="w-5 h-5"
                  fill={isWishlisted ? "#B79A57" : "none"}
                />
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex items-center gap-4 py-4 border-y border-gray-100 mb-6">
              {[
                { icon: <Truck className="w-4 h-4" />, text: "Free Shipping" },
                {
                  icon: <RotateCcw className="w-4 h-4" />,
                  text: "Free Returns",
                },
                {
                  icon: <ShieldCheck className="w-4 h-4" />,
                  text: "Secure Checkout",
                },
              ].map((b) => (
                <div
                  key={b.text}
                  className="flex items-center gap-1.5 text-xs font-jakarta text-gray-500"
                >
                  <span className="text-gold">{b.icon}</span>
                  {b.text}
                </div>
              ))}
            </div>

            {/* Accordion */}
            <div className="space-y-2">
              {ACCORDION_SECTIONS.map((sec) => (
                <div
                  key={sec.key}
                  className="border border-gray-100 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleSection(sec.key)}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold font-jakarta text-charcoal hover:bg-cream transition-colors duration-200"
                    data-ocid={`product.${sec.key}.toggle`}
                  >
                    {sec.label}
                    {expandedSection === sec.key ? (
                      <ChevronUp className="w-4 h-4 text-gold" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                  {expandedSection === sec.key && (
                    <div className="px-4 pb-4">
                      <p className="text-sm text-gray-600 font-jakarta leading-relaxed">
                        {sec.content}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mb-16">
          <h2 className="font-playfair text-2xl font-bold text-charcoal mb-8">
            Customer Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8">
            {/* Average */}
            <div className="bg-white rounded-2xl p-6 shadow-card text-center w-full md:w-48">
              <div className="text-5xl font-bold text-charcoal font-playfair mb-2">
                {product.rating}
              </div>
              <StarRating rating={product.rating} size="md" showCount={false} />
              <p className="text-gray-400 text-xs font-jakarta mt-2">
                {product.reviews} reviews
              </p>
              <div className="mt-4 space-y-1.5">
                {RATING_BREAKDOWN.map((r) => (
                  <div key={r.stars} className="flex items-center gap-2">
                    <span className="text-xs font-jakarta text-gray-500 w-3">
                      {r.stars}
                    </span>
                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold rounded-full"
                        style={{ width: `${r.pct}%` }}
                      />
                    </div>
                    <span className="text-xs font-jakarta text-gray-400 w-6">
                      {r.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
            {/* Review list */}
            <div className="space-y-4">
              {MOCK_REVIEWS.map((rev, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-5 shadow-card"
                  data-ocid={`review.item.${i + 1}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-charcoal font-jakarta text-sm">
                        {rev.name}
                      </p>
                      <p className="text-xs text-gray-400 font-jakarta">
                        {rev.date}
                      </p>
                    </div>
                    <StarRating
                      rating={rev.rating}
                      size="sm"
                      showCount={false}
                    />
                  </div>
                  <p className="text-gray-600 text-sm font-jakarta leading-relaxed">
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related products */}
        <section>
          <h2 className="font-playfair text-2xl font-bold text-charcoal mb-6">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
