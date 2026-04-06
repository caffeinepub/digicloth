import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowLeft, Info, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { useApp } from "../context/AppContext";
import { Link, useNavigate } from "../router";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, user } =
    useApp();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [loginModal, setLoginModal] = useState(false);

  const SHIPPING = cartTotal >= 150 ? 0 : 9.99;
  const DISCOUNT = promoApplied ? cartTotal * 0.1 : 0;
  const TAX = (cartTotal - DISCOUNT) * 0.08;
  const TOTAL = cartTotal - DISCOUNT + SHIPPING + TAX;

  const handlePromo = () => {
    if (promoCode.trim().toUpperCase() === "WELCOME10") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try WELCOME10");
      setPromoApplied(false);
    }
  };

  const handleCheckout = () => {
    if (!user) {
      setLoginModal(true);
      return;
    }
    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <Layout>
        <div
          className="max-w-2xl mx-auto px-4 py-24 text-center animate-fadeIn"
          data-ocid="cart.empty_state"
        >
          <div className="w-24 h-24 rounded-full bg-cream flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-gray-300" />
          </div>
          <h1 className="font-playfair text-3xl font-bold text-charcoal mb-3">
            Your cart is empty
          </h1>
          <p className="text-gray-500 font-jakarta mb-8">
            Looks like you haven't added anything yet. Let's change that.
          </p>
          <Link
            to="/products"
            className="btn-gold px-8 py-3.5 rounded-full font-semibold font-jakarta inline-flex items-center gap-2"
            data-ocid="cart.start_shopping.link"
          >
            <ShoppingBag className="w-4 h-4" /> Start Shopping
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn">
        <div className="flex items-center gap-3 mb-8">
          <Link
            to="/products"
            className="text-gray-400 hover:text-gold transition-colors"
            data-ocid="cart.back.link"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-playfair text-3xl font-bold text-charcoal">
            Shopping Cart
          </h1>
          <span className="bg-gold text-white text-xs font-semibold font-jakarta px-2.5 py-1 rounded-full">
            {cartItems.length} items
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          {/* Cart items */}
          <div className="space-y-4">
            {cartItems.map((item, i) => (
              <div
                key={`${item.productId}-${item.size}-${item.color}`}
                className="bg-white rounded-2xl p-4 shadow-card flex gap-4"
                data-ocid={`cart.item.${i + 1}`}
              >
                <Link to={`/products/${item.productId}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover rounded-xl bg-cream flex-shrink-0"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <Link to={`/products/${item.productId}`}>
                      <h3 className="font-playfair font-semibold text-charcoal hover:text-gold transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                    </Link>
                    <button
                      onClick={() =>
                        removeFromCart(item.productId, item.size, item.color)
                      }
                      className="ml-2 text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                      data-ocid={`cart.delete_button.${i + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex gap-3 mt-1 mb-3">
                    <span className="text-xs font-jakarta text-gray-400 bg-cream px-2 py-0.5 rounded-full">
                      {item.color}
                    </span>
                    <span className="text-xs font-jakarta text-gray-400 bg-cream px-2 py-0.5 rounded-full">
                      {item.size}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    {/* Qty stepper */}
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.size,
                            item.color,
                            item.quantity - 1,
                          )
                        }
                        className="px-3 py-1.5 hover:bg-cream transition-colors text-gray-500 text-sm font-bold"
                        data-ocid={`cart.qty_minus.${i + 1}`}
                      >
                        −
                      </button>
                      <span className="px-3 py-1.5 text-sm font-semibold font-jakarta border-x border-gray-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.size,
                            item.color,
                            item.quantity + 1,
                          )
                        }
                        className="px-3 py-1.5 hover:bg-cream transition-colors text-gray-500 text-sm font-bold"
                        data-ocid={`cart.qty_plus.${i + 1}`}
                      >
                        +
                      </button>
                    </div>
                    <span className="font-bold text-charcoal font-jakarta">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <Link
              to="/products"
              className="flex items-center gap-2 text-sm font-jakarta text-gray-400 hover:text-gold transition-colors px-1"
              data-ocid="cart.continue_shopping.link"
            >
              <ArrowLeft className="w-4 h-4" /> Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-card h-fit sticky top-24">
            <h2 className="font-playfair font-bold text-charcoal text-xl mb-5">
              Order Summary
            </h2>

            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm font-jakarta text-gray-600">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-sm font-jakarta text-green-600">
                  <span>Promo (WELCOME10)</span>
                  <span>-${DISCOUNT.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-jakarta text-gray-600">
                <span className="flex items-center gap-1">
                  Shipping
                  {SHIPPING === 0 && (
                    <span className="text-xs bg-green-100 text-green-600 px-1.5 py-0.5 rounded-full font-semibold">
                      FREE
                    </span>
                  )}
                </span>
                <span>
                  {SHIPPING === 0 ? "Free" : `$${SHIPPING.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-jakarta text-gray-600">
                <span className="flex items-center gap-1.5">
                  Estimated Tax
                  <Info className="w-3 h-3 text-gray-300" />
                </span>
                <span>${TAX.toFixed(2)}</span>
              </div>
              {cartTotal < 150 && (
                <div className="bg-gold/5 border border-gold/20 rounded-xl p-3">
                  <p className="text-xs font-jakarta text-gold">
                    Add ${(150 - cartTotal).toFixed(2)} more for free shipping!
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 pt-4 mb-5">
              <div className="flex justify-between font-bold font-jakarta text-charcoal text-lg">
                <span>Total</span>
                <span>${TOTAL.toFixed(2)}</span>
              </div>
            </div>

            {/* Promo code */}
            <div className="mb-5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    placeholder="Promo code"
                    className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm font-jakarta focus:outline-none focus:border-gold transition-colors"
                    data-ocid="cart.promo.input"
                  />
                </div>
                <button
                  onClick={handlePromo}
                  disabled={promoApplied}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold font-jakarta transition-all duration-200 ${
                    promoApplied ? "bg-green-100 text-green-600" : "btn-gold"
                  }`}
                  data-ocid="cart.promo.button"
                >
                  {promoApplied ? "✓ Applied" : "Apply"}
                </button>
              </div>
              {promoError && (
                <p
                  className="text-red-500 text-xs mt-1.5 font-jakarta"
                  data-ocid="cart.promo.error_state"
                >
                  {promoError}
                </p>
              )}
            </div>

            <button
              onClick={handleCheckout}
              className="w-full btn-gold py-4 rounded-2xl font-semibold font-jakarta mb-3"
              data-ocid="cart.checkout.primary_button"
            >
              Proceed to Checkout
            </button>

            <div className="flex items-center justify-center gap-2 text-gray-300 text-[10px] font-jakarta">
              {["VISA", "MC", "AMEX", "PayPal"].map((p) => (
                <span
                  key={p}
                  className="bg-gray-50 border border-gray-200 px-1.5 py-0.5 rounded text-[9px] font-bold text-gray-400"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Login modal */}
        <Dialog open={loginModal} onOpenChange={setLoginModal}>
          <DialogContent data-ocid="cart.login.modal">
            <DialogHeader>
              <DialogTitle className="font-playfair">
                Sign In to Continue
              </DialogTitle>
            </DialogHeader>
            <p className="text-gray-500 font-jakarta text-sm">
              Please sign in or create an account to proceed to checkout.
            </p>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => {
                  setLoginModal(false);
                  navigate("/login");
                }}
                className="flex-1 btn-gold py-3 rounded-xl font-semibold font-jakarta text-sm"
                data-ocid="cart.login.confirm_button"
              >
                Sign In
              </button>
              <button
                onClick={() => setLoginModal(false)}
                className="flex-1 py-3 border border-gray-200 rounded-xl font-semibold font-jakarta text-sm text-gray-600 hover:border-gold hover:text-gold transition-colors"
                data-ocid="cart.login.cancel_button"
              >
                Cancel
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
