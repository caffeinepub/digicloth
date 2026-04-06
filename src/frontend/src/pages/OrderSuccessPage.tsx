import { useEffect, useState } from "react";
import { Layout } from "../components/Layout";
import { useApp } from "../context/AppContext";
import { Link } from "../router";

export default function OrderSuccessPage() {
  const { orders } = useApp();
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const saved = sessionStorage.getItem("lastOrderId");
    if (saved) {
      setOrderId(saved);
    } else if (orders.length > 0) {
      setOrderId(orders[0].id);
    }
  }, [orders]);

  const order = orders.find((o) => o.id === orderId) || orders[0];

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-16 text-center animate-fadeIn">
        {/* Animated checkmark */}
        <div className="relative w-28 h-28 mx-auto mb-8">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#B79A57"
              strokeWidth="4"
              className="animate-check-circle"
            />
            <path
              d="M28 50 L44 66 L72 34"
              fill="none"
              stroke="#B79A57"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-check-mark"
            />
          </svg>
        </div>

        <h1 className="font-playfair text-4xl font-bold text-charcoal mb-2">
          Order Confirmed!
        </h1>
        {orderId && (
          <p className="text-lg font-jakarta font-semibold text-gold mb-2">
            {orderId}
          </p>
        )}
        <p className="text-gray-500 font-jakarta mb-8">
          A confirmation has been sent to{" "}
          {order?.address?.email || "your email"}.
        </p>

        {/* Order summary card */}
        {order && (
          <div className="bg-white rounded-2xl shadow-card p-6 mb-8 text-left">
            <h3 className="font-playfair font-semibold text-charcoal mb-4">
              Order Summary
            </h3>
            <div className="space-y-3 mb-4">
              {order.items.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-14 object-cover rounded-xl bg-cream"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold font-jakarta text-charcoal">
                      {item.name}
                    </p>
                    <p className="text-xs font-jakarta text-gray-400">
                      {item.color} · {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-bold font-jakarta text-charcoal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold font-jakarta text-charcoal">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        )}

        {/* Delivery estimate */}
        <div className="bg-gold/10 border border-gold/20 rounded-xl p-4 mb-8">
          <p className="font-jakarta text-sm text-charcoal">
            <span className="font-semibold text-gold">Estimated Delivery:</span>{" "}
            3–5 business days
          </p>
        </div>

        {/* CTAs */}
        <div className="flex gap-4 justify-center">
          <Link
            to="/profile"
            className="px-8 py-3.5 border-2 border-gold text-gold font-semibold font-jakarta rounded-full hover:bg-gold hover:text-white transition-all duration-200"
            data-ocid="success.track_order.link"
          >
            Track Order
          </Link>
          <Link
            to="/"
            className="btn-gold px-8 py-3.5 rounded-full font-semibold font-jakarta"
            data-ocid="success.continue_shopping.link"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </Layout>
  );
}
