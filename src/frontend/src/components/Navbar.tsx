import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { Link, useNavigate } from "../router";

const NAV_LINKS = [
  { label: "New Arrivals", href: "/products?category=new" },
  { label: "Women", href: "/products?category=Women" },
  { label: "Men", href: "/products?category=Men" },
  { label: "Accessories", href: "/products?category=Accessories" },
  { label: "Collections", href: "/products" },
];

export function Navbar() {
  const { cartCount, user, wishlist } = useApp();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        <div className="mx-auto px-4 max-w-7xl">
          <nav
            className={`glass-dark rounded-2xl px-5 py-3 flex items-center justify-between transition-shadow duration-300 ${
              scrolled ? "shadow-xl" : "shadow-lg"
            }`}
          >
            {/* Logo */}
            <Link to="/" className="flex-shrink-0" data-ocid="nav.home.link">
              <img
                src="/assets/generated/digicloth-logo-transparent.dim_400x120.png"
                alt="DigiCloth"
                className="h-8 w-auto object-contain"
              />
            </Link>

            {/* Center nav — desktop */}
            <div className="hidden lg:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-sm font-medium font-jakarta text-gray-300 hover:text-gold transition-colors duration-200 relative group"
                  data-ocid={`nav.${link.label.toLowerCase().replace(/\s/g, "_")}.link`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-gray-300 hover:text-gold transition-colors duration-200 rounded-lg hover:bg-white/5"
                data-ocid="nav.search.button"
                aria-label="Search"
              >
                <Search className="w-4.5 h-4.5 w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link
                to="/profile"
                className="relative p-2 text-gray-300 hover:text-gold transition-colors duration-200 rounded-lg hover:bg-white/5"
                data-ocid="nav.wishlist.link"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-gold text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Account */}
              <Link
                to={user ? "/profile" : "/login"}
                className="p-2 text-gray-300 hover:text-gold transition-colors duration-200 rounded-lg hover:bg-white/5"
                data-ocid="nav.account.link"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative p-2 text-gray-300 hover:text-gold transition-colors duration-200 rounded-lg hover:bg-white/5"
                data-ocid="nav.cart.link"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-gold text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-gray-300 hover:text-gold transition-colors duration-200"
                data-ocid="nav.mobile_menu.toggle"
                aria-label="Menu"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </nav>

          {/* Inline search bar */}
          {searchOpen && (
            <div className="mt-2 glass-dark rounded-xl px-4 py-3 animate-fadeIn">
              <form onSubmit={handleSearch} className="flex items-center gap-3">
                <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  autoFocus
                  className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none text-sm font-jakarta"
                  data-ocid="nav.search.input"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={closeMobile}>
          <div className="absolute inset-0 bg-black/60" />
          <div
            className="absolute top-0 left-0 right-0 bg-charcoal pt-20 pb-6 px-6 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={closeMobile}
                  className="flex items-center justify-between py-3 text-gray-200 hover:text-gold font-jakarta font-medium border-b border-white/5 transition-colors duration-200"
                  data-ocid={`mobile.${link.label.toLowerCase().replace(/\s/g, "_")}.link`}
                >
                  {link.label}
                  <ChevronDown className="w-4 h-4 -rotate-90" />
                </Link>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <Link
                to={user ? "/profile" : "/login"}
                onClick={closeMobile}
                className="flex-1 py-3 text-center rounded-xl bg-gold text-white font-semibold font-jakarta text-sm"
                data-ocid="mobile.account.button"
              >
                {user ? "My Account" : "Sign In"}
              </Link>
              <Link
                to="/cart"
                onClick={closeMobile}
                className="flex-1 py-3 text-center rounded-xl border border-gold text-gold font-semibold font-jakarta text-sm"
                data-ocid="mobile.cart.button"
              >
                Cart ({cartCount})
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
