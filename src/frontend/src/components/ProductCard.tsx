import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import type { Product } from "../data/products";
import { Link } from "../router";
import { StarRating } from "./StarRating";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, wishlist, toggleWishlist } = useApp();
  const [added, setAdded] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: product.sizes[0],
      color: product.colors[0],
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  return (
    <Link
      to={`/products/${product.id}`}
      className="group block"
      data-ocid={`product.item.${product.id}`}
    >
      <div className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
        {/* Image */}
        <div className="relative overflow-hidden bg-cream aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover img-zoom"
            loading="lazy"
          />
          {/* Badge */}
          {product.badge && (
            <span className="absolute top-3 left-3 bg-gold text-white text-xs font-semibold font-jakarta px-2.5 py-1 rounded-full uppercase tracking-wide">
              {product.badge}
            </span>
          )}
          {discount > 0 && !product.badge && (
            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-semibold font-jakarta px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {/* Wishlist */}
          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200
              ${
                isWishlisted
                  ? "bg-gold text-white"
                  : "bg-white/80 text-gray-400 hover:text-gold hover:bg-white"
              }`}
            data-ocid="product.wishlist.toggle"
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
          >
            <Heart className="w-4 h-4" fill={isWishlisted ? "white" : "none"} />
          </button>
          {/* Quick add overlay */}
          <div className="absolute bottom-0 left-0 right-0 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className={`w-full py-3 font-semibold text-sm font-jakarta flex items-center justify-center gap-2 transition-colors duration-200
                ${added ? "bg-green-500 text-white" : "bg-charcoal text-white hover:bg-gold"}`}
              data-ocid={`product.add_button.${product.id}`}
            >
              <ShoppingBag className="w-4 h-4" />
              {added ? "Added!" : "Quick Add"}
            </button>
          </div>
        </div>
        {/* Info */}
        <div className="p-4">
          <p className="text-xs font-jakarta text-gray-400 uppercase tracking-widest mb-1">
            {product.category}
          </p>
          <h3 className="font-playfair font-semibold text-charcoal text-base mb-2 line-clamp-1 group-hover:text-gold transition-colors duration-200">
            {product.name}
          </h3>
          <div className="mb-2">
            <StarRating
              rating={product.rating}
              reviews={product.reviews}
              size="sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gold font-semibold text-base font-jakarta">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-gray-400 text-sm line-through font-jakarta">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
