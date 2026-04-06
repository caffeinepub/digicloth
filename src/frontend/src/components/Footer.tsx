import { Facebook, Instagram, Twitter } from "lucide-react";
import { useState } from "react";
import { SiPinterest } from "react-icons/si";
import { Link } from "../router";

const SHOP_LINKS = [
  { label: "Women", href: "/products?category=Women" },
  { label: "Men", href: "/products?category=Men" },
  { label: "Accessories", href: "/products?category=Accessories" },
  { label: "New Arrivals", href: "/products?category=new" },
  { label: "Sale", href: "/products" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/" },
  { label: "Careers", href: "/" },
  { label: "Press", href: "/" },
  { label: "Sustainability", href: "/" },
];

const SUPPORT_LINKS = [
  { label: "FAQ", href: "/" },
  { label: "Shipping", href: "/" },
  { label: "Returns", href: "/" },
  { label: "Size Guide", href: "/" },
  { label: "Contact", href: "/" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/" },
  { label: "Terms of Service", href: "/" },
  { label: "Cookie Policy", href: "/" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const year = new Date().getFullYear();
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-charcoal text-gray-300">
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-8">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand col */}
          <div className="col-span-2">
            <Link to="/">
              <img
                src="/assets/generated/digicloth-logo-transparent.dim_400x120.png"
                alt="DigiCloth"
                className="h-8 w-auto object-contain mb-4 brightness-200"
              />
            </Link>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed font-jakarta">
              Premium fashion crafted with intention. Elevate your wardrobe with
              curated apparel and accessories.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { icon: <Instagram className="w-4 h-4" />, label: "Instagram" },
                { icon: <Twitter className="w-4 h-4" />, label: "Twitter" },
                { icon: <Facebook className="w-4 h-4" />, label: "Facebook" },
                {
                  icon: <SiPinterest className="w-4 h-4" />,
                  label: "Pinterest",
                },
              ].map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full bg-charcoal-lighter flex items-center justify-center hover:bg-gold hover:text-white text-gray-400 transition-all duration-200"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div>
            <h4 className="font-playfair font-semibold text-white mb-4 text-sm uppercase tracking-widest">
              Shop
            </h4>
            <ul className="space-y-2">
              {SHOP_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="text-sm text-gray-400 hover:text-gold transition-colors duration-200 font-jakarta"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-playfair font-semibold text-white mb-4 text-sm uppercase tracking-widest">
              Company
            </h4>
            <ul className="space-y-2">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="text-sm text-gray-400 hover:text-gold transition-colors duration-200 font-jakarta"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-playfair font-semibold text-white mb-4 text-sm uppercase tracking-widest">
              Support
            </h4>
            <ul className="space-y-2">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="text-sm text-gray-400 hover:text-gold transition-colors duration-200 font-jakarta"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-playfair font-semibold text-white mb-4 text-sm uppercase tracking-widest">
              Legal
            </h4>
            <ul className="space-y-2">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    className="text-sm text-gray-400 hover:text-gold transition-colors duration-200 font-jakarta"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-charcoal-lighter rounded-2xl p-6 md:p-8 mb-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex-1">
              <h3 className="font-playfair font-semibold text-white text-xl mb-1">
                Join the Inner Circle
              </h3>
              <p className="text-gray-400 text-sm font-jakarta">
                Get exclusive access to new collections, private sales, and
                style inspiration.
              </p>
            </div>
            {subscribed ? (
              <div className="text-gold font-semibold font-jakarta">
                ✓ You're on the list! Welcome.
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex gap-3 w-full md:w-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 md:w-64 bg-charcoal text-white placeholder-gray-500 px-4 py-2.5 rounded-xl text-sm font-jakarta border border-white/10 focus:outline-none focus:border-gold transition-colors duration-200"
                  data-ocid="footer.email.input"
                />
                <button
                  type="submit"
                  className="btn-gold px-5 py-2.5 rounded-xl text-sm font-semibold font-jakarta whitespace-nowrap"
                  data-ocid="footer.subscribe.button"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-gray-500 text-sm font-jakarta">
            © {year} DigiCloth. Built with ❤️ using{" "}
            <a
              href={utmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          {/* Payment icons */}
          <div className="flex items-center gap-2 text-gray-500 text-xs font-jakarta">
            <span>Accepted payments:</span>
            {["VISA", "MC", "AMEX", "PayPal"].map((p) => (
              <span
                key={p}
                className="bg-white/10 px-2 py-1 rounded text-[10px] font-bold text-gray-300"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
