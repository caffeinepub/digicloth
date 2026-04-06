import { ChevronDown, ChevronUp, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";
import { useSearchParams } from "../router";

const CATEGORIES = ["All", "Women", "Men", "Accessories"];
const SIZES = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
  "One Size",
  "28",
  "30",
  "32",
  "34",
  "36",
  "37",
  "38",
  "39",
  "40",
  "41",
  "42",
];
const PRICE_RANGES = [
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "$200 - $300", min: 200, max: 300 },
  { label: "$300+", min: 300, max: Number.POSITIVE_INFINITY },
];

type SortOption = "newest" | "price-asc" | "price-desc" | "rating";

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.category || "All";
  const searchQuery = searchParams.search || "";

  const [category, setCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : "All",
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<{
    min: number;
    max: number;
  } | null>(null);
  const [sort, setSort] = useState<SortOption>("newest");
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sizeExpanded, setSizeExpanded] = useState(false);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (CATEGORIES.includes(initialCategory)) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  const toggleSize = (s: string) => {
    setSelectedSizes((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s],
    );
  };

  const filtered = useMemo(() => {
    let result = [...products];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }
    if (category !== "All" && category !== "new") {
      result = result.filter((p) => p.category === category);
    }
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s)),
      );
    }
    if (priceRange) {
      result = result.filter(
        (p) => p.price >= priceRange.min && p.price <= priceRange.max,
      );
    }
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return result;
  }, [category, selectedSizes, priceRange, sort, searchQuery]);

  const activeFiltersCount =
    (category !== "All" ? 1 : 0) + selectedSizes.length + (priceRange ? 1 : 0);

  const clearFilters = () => {
    setCategory("All");
    setSelectedSizes([]);
    setPriceRange(null);
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-playfair font-semibold text-charcoal mb-3 text-sm uppercase tracking-widest">
          Category
        </h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="radio"
                name="category"
                checked={category === cat}
                onChange={() => setCategory(cat)}
                className="accent-gold"
                data-ocid={`filter.${cat.toLowerCase()}.radio`}
              />
              <span
                className={`text-sm font-jakarta transition-colors duration-200 ${
                  category === cat
                    ? "text-gold font-semibold"
                    : "text-gray-600 group-hover:text-charcoal"
                }`}
              >
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-playfair font-semibold text-charcoal mb-3 text-sm uppercase tracking-widest">
          Price Range
        </h3>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="radio"
              name="price"
              checked={priceRange === null}
              onChange={() => setPriceRange(null)}
              className="accent-gold"
            />
            <span
              className={`text-sm font-jakarta ${priceRange === null ? "text-gold font-semibold" : "text-gray-600"}`}
            >
              All Prices
            </span>
          </label>
          {PRICE_RANGES.map((range) => (
            <label
              key={range.label}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="radio"
                name="price"
                checked={priceRange?.min === range.min}
                onChange={() =>
                  setPriceRange({ min: range.min, max: range.max })
                }
                className="accent-gold"
              />
              <span
                className={`text-sm font-jakarta transition-colors duration-200 ${
                  priceRange?.min === range.min
                    ? "text-gold font-semibold"
                    : "text-gray-600 group-hover:text-charcoal"
                }`}
              >
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <button
          onClick={() => setSizeExpanded(!sizeExpanded)}
          className="flex items-center justify-between w-full mb-3"
          data-ocid="filter.size.toggle"
        >
          <h3 className="font-playfair font-semibold text-charcoal text-sm uppercase tracking-widest">
            Size
          </h3>
          {sizeExpanded ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>
        {sizeExpanded && (
          <div className="flex flex-wrap gap-2">
            {SIZES.slice(0, 8).map((s) => (
              <button
                key={s}
                onClick={() => toggleSize(s)}
                className={`px-3 py-1 rounded-full text-xs font-jakarta font-medium border transition-all duration-200 ${
                  selectedSizes.includes(s)
                    ? "bg-gold text-white border-gold"
                    : "border-gray-200 text-gray-600 hover:border-gold hover:text-gold"
                }`}
                data-ocid={`filter.size.${s.toLowerCase()}.toggle`}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Clear */}
      {activeFiltersCount > 0 && (
        <button
          onClick={clearFilters}
          className="w-full py-2 border border-red-300 text-red-500 text-sm font-jakarta font-medium rounded-xl hover:bg-red-50 transition-colors duration-200"
          data-ocid="filter.clear.button"
        >
          Clear All Filters ({activeFiltersCount})
        </button>
      )}
    </div>
  );

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn">
        {/* Header */}
        <div className="flex items-end justify-between mb-6">
          <div>
            {searchQuery && (
              <p className="text-gold text-xs uppercase tracking-widest font-jakarta mb-1">
                Search results for
              </p>
            )}
            <h1 className="font-playfair text-3xl font-bold text-charcoal">
              {searchQuery
                ? `"${searchQuery}"`
                : category === "All"
                  ? "All Products"
                  : category}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm font-jakarta text-gray-600"
              data-ocid="filter.mobile.toggle"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-jakarta text-gray-600 focus:outline-none focus:border-gold bg-white"
              data-ocid="products.sort.select"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Best Rating</option>
            </select>
          </div>
        </div>

        {/* Active filter tags */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {category !== "All" && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-gold/10 text-gold text-xs rounded-full font-jakarta font-medium">
                {category}
                <button onClick={() => setCategory("All")}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {priceRange && (
              <span className="flex items-center gap-1.5 px-3 py-1 bg-gold/10 text-gold text-xs rounded-full font-jakarta font-medium">
                {PRICE_RANGES.find((r) => r.min === priceRange.min)?.label}
                <button onClick={() => setPriceRange(null)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedSizes.map((s) => (
              <span
                key={s}
                className="flex items-center gap-1.5 px-3 py-1 bg-gold/10 text-gold text-xs rounded-full font-jakarta font-medium"
              >
                Size {s}
                <button onClick={() => toggleSize(s)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-card sticky top-24">
              <FilterSidebar />
            </div>
          </aside>

          {/* Mobile filters */}
          {mobileFiltersOpen && (
            <div
              className="lg:hidden fixed inset-0 z-40"
              onClick={() => setMobileFiltersOpen(false)}
            >
              <div className="absolute inset-0 bg-black/40" />
              <div
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-playfair font-bold text-charcoal">
                    Filters
                  </h2>
                  <button onClick={() => setMobileFiltersOpen(false)}>
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <FilterSidebar />
              </div>
            </div>
          )}

          {/* Products grid */}
          <div className="flex-1">
            <p className="text-gray-500 text-sm font-jakarta mb-4">
              Showing {filtered.length} of {products.length} products
            </p>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Array(6)
                  .fill(0)
                  .map((_, i) => (
                    <div
                      key={i}
                      className="rounded-2xl overflow-hidden animate-pulse"
                    >
                      <div className="aspect-[3/4] bg-gray-200" />
                      <div className="p-4 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4" />
                        <div className="h-3 bg-gray-200 rounded w-1/2" />
                      </div>
                    </div>
                  ))}
              </div>
            ) : filtered.length === 0 ? (
              <div
                className="text-center py-16"
                data-ocid="products.empty_state"
              >
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                  <SlidersHorizontal className="w-7 h-7 text-gray-300" />
                </div>
                <h3 className="font-playfair text-xl font-semibold text-charcoal mb-2">
                  No products found
                </h3>
                <p className="text-gray-500 font-jakarta text-sm mb-4">
                  Try adjusting your filters or search query.
                </p>
                <button
                  onClick={clearFilters}
                  className="btn-gold px-6 py-2 rounded-full text-sm font-semibold font-jakarta"
                  data-ocid="products.clear_filters.button"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {filtered.map((product, i) => (
                  <div
                    key={product.id}
                    className="animate-fadeInUp"
                    style={{
                      animationDelay: `${i * 0.05}s`,
                      animationFillMode: "both",
                    }}
                    data-ocid={`products.item.${i + 1}`}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
