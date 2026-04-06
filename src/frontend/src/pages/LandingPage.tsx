import {
  ArrowRight,
  ChevronRight,
  RotateCcw,
  Shield,
  Star,
  Truck,
} from "lucide-react";
import { Layout } from "../components/Layout";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";
import { Link, useNavigate } from "../router";

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "The quality is absolutely incredible. My Cashmere Turtleneck arrived perfectly packaged and it's softer than anything I own. DigiCloth has completely changed my approach to building a wardrobe.",
    date: "March 2026",
  },
  {
    name: "James K.",
    rating: 5,
    text: "I ordered the Slim Charcoal Suit Jacket for an important presentation. The fit was perfect right out of the box and I received so many compliments. Exceptional value for premium tailoring.",
    date: "February 2026",
  },
  {
    name: "Priya L.",
    rating: 4,
    text: "Love the curation. Everything feels intentional and high quality. The Wide-Leg Trousers are my new wardrobe staple — I wear them to everything from coffee meetings to dinner.",
    date: "January 2026",
  },
];

const FEATURES = [
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Free Shipping",
    desc: "On all orders over $150",
  },
  {
    icon: <RotateCcw className="w-6 h-6" />,
    title: "Easy Returns",
    desc: "30-day hassle-free returns",
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: "Premium Quality",
    desc: "Ethically sourced materials",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Secure Payment",
    desc: "256-bit SSL encryption",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  const newArrivals = products.slice(0, 4);
  const trending = products.slice(4, 8);

  return (
    <Layout>
      <div className="animate-fadeIn">
        {/* HERO */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
          <img
            src="/assets/generated/hero-banner.dim_1400x700.jpg"
            alt="Hero"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Left gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
            <div className="max-w-xl animate-fadeInUp">
              <p className="text-gold uppercase text-xs tracking-[0.3em] font-jakarta font-medium mb-4">
                New Collection 2026
              </p>
              <h1 className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
                Elevate
                <span className="text-gold block">Your Style</span>
              </h1>
              <p className="text-gray-200 text-lg font-jakarta mb-8 leading-relaxed">
                Premium Apparel &amp; Accessories — crafted for those who wear
                their standards.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate("/products")}
                  className="btn-gold px-8 py-3.5 rounded-full font-semibold font-jakarta flex items-center gap-2 group"
                  data-ocid="hero.shop.primary_button"
                >
                  Shop Collection
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                <button
                  onClick={() => navigate("/products")}
                  className="px-8 py-3.5 rounded-full font-semibold font-jakarta border-2 border-white text-white hover:bg-white hover:text-charcoal transition-all duration-200"
                  data-ocid="hero.discover.secondary_button"
                >
                  Discover More
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-playfair text-3xl font-bold text-charcoal uppercase tracking-wide">
              Curated Collections
            </h2>
            <div className="h-0.5 flex-1 bg-gold/20 ml-6" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: "Women",
                image: "/assets/generated/category-women.dim_800x500.jpg",
                href: "/products?category=Women",
              },
              {
                label: "Men",
                image: "/assets/generated/category-men.dim_800x500.jpg",
                href: "/products?category=Men",
              },
              {
                label: "Accessories",
                image: "/assets/generated/category-accessories.dim_800x500.jpg",
                href: "/products?category=Accessories",
              },
            ].map((cat) => (
              <Link
                key={cat.label}
                to={cat.href}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] block card-hover"
                data-ocid={`category.${cat.label.toLowerCase()}.link`}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="absolute inset-0 w-full h-full object-cover img-zoom"
                />
                <div className="absolute inset-0 img-overlay" />
                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-gold uppercase tracking-widest font-jakarta mb-1">
                      Explore
                    </p>
                    <h3 className="font-playfair text-2xl font-bold text-white uppercase">
                      {cat.label}
                    </h3>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-gold/20 border border-gold flex items-center justify-center group-hover:bg-gold transition-colors duration-300">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* NEW ARRIVALS */}
        <section className="bg-cream py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gold uppercase text-xs tracking-[0.25em] font-jakarta font-medium mb-1">
                  Fresh Styles
                </p>
                <h2 className="font-playfair text-3xl font-bold text-charcoal uppercase tracking-wide">
                  New Arrivals
                  <span className="block w-12 h-0.5 bg-gold mt-2" />
                </h2>
              </div>
              <Link
                to="/products"
                className="text-sm font-semibold font-jakarta text-gold hover:text-gold-dark flex items-center gap-1.5 transition-colors duration-200"
                data-ocid="new_arrivals.view_all.link"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* TRENDING */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-gold uppercase text-xs tracking-[0.25em] font-jakarta font-medium mb-1">
                  Most Loved
                </p>
                <h2 className="font-playfair text-3xl font-bold text-charcoal uppercase tracking-wide">
                  Trending Now
                  <span className="block w-12 h-0.5 bg-gold mt-2" />
                </h2>
              </div>
              <Link
                to="/products"
                className="text-sm font-semibold font-jakarta text-gold hover:text-gold-dark flex items-center gap-1.5 transition-colors duration-200"
                data-ocid="trending.view_all.link"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {trending.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* WHY DIGICLOTH */}
        <section className="bg-cream-dark py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <p className="text-gold uppercase text-xs tracking-[0.25em] font-jakarta font-medium mb-2">
                Our Promise
              </p>
              <h2 className="font-playfair text-3xl font-bold text-charcoal uppercase tracking-wide">
                Why DigiCloth
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {FEATURES.map((f, i) => (
                <div
                  key={f.title}
                  className={`bg-white rounded-2xl p-6 text-center shadow-card hover:shadow-card-hover transition-shadow duration-300 stagger-${i + 1} animate-fadeInUp`}
                >
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4 text-gold">
                    {f.icon}
                  </div>
                  <h3 className="font-playfair font-semibold text-charcoal mb-1">
                    {f.title}
                  </h3>
                  <p className="text-gray-500 text-sm font-jakarta">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-16 max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-gold uppercase text-xs tracking-[0.25em] font-jakarta font-medium mb-2">
              Customer Love
            </p>
            <h2 className="font-playfair text-3xl font-bold text-charcoal uppercase tracking-wide">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-card">
                <div className="flex items-center gap-1 mb-3">
                  {Array(t.rating)
                    .fill(0)
                    .map((_, j) => (
                      <svg key={j} className="w-4 h-4" viewBox="0 0 20 20">
                        <path
                          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                          fill="#B79A57"
                        />
                      </svg>
                    ))}
                </div>
                <p className="text-gray-600 text-sm font-jakarta leading-relaxed mb-4 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-charcoal text-sm font-jakarta">
                    {t.name}
                  </p>
                  <p className="text-gray-400 text-xs font-jakarta">{t.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* NEWSLETTER */}
        <section className="bg-charcoal py-16 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-gold uppercase text-xs tracking-[0.25em] font-jakarta font-medium mb-3">
              Exclusive Access
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-3">
              Get 10% Off Your First Order
            </h2>
            <p className="text-gray-400 font-jakarta mb-8">
              Join our mailing list for exclusive offers and early access to new
              collections.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-charcoal-lighter border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl text-sm font-jakarta focus:outline-none focus:border-gold transition-colors duration-200"
                data-ocid="newsletter.email.input"
              />
              <button
                type="submit"
                className="btn-gold px-6 py-3 rounded-xl text-sm font-semibold font-jakarta whitespace-nowrap"
                data-ocid="newsletter.subscribe.button"
              >
                Subscribe
              </button>
            </form>
            <p className="text-gray-500 text-xs font-jakarta mt-3">
              No spam, unsubscribe anytime. Use code WELCOME10 at checkout.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
