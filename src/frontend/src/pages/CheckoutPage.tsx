import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Check, Lock } from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { useApp } from "../context/AppContext";
import type { ShippingAddress } from "../context/AppContext";
import { useNavigate } from "../router";

const STEPS = ["Shipping", "Payment", "Review"];

const EMPTY_ADDRESS: ShippingAddress = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  zip: "",
  country: "United States",
};

export default function CheckoutPage() {
  const { cartItems, cartTotal, placeOrder, user } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [address, setAddress] = useState<ShippingAddress>(
    user
      ? {
          ...EMPTY_ADDRESS,
          email: user.email,
          firstName: user.name.split(" ")[0],
          lastName: user.name.split(" ")[1] || "",
        }
      : EMPTY_ADDRESS,
  );
  const [addrErrors, setAddrErrors] = useState<
    Partial<Record<keyof ShippingAddress, string>>
  >({});
  const [saveAddress, setSaveAddress] = useState(false);

  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [payErrors, setPayErrors] = useState<Record<string, string>>({});

  const [placing, setPlacing] = useState(false);

  const SHIPPING_COST = cartTotal >= 150 ? 0 : 9.99;
  const TAX = cartTotal * 0.08;
  const TOTAL = cartTotal + SHIPPING_COST + TAX;

  const validateAddress = () => {
    const errs: Partial<Record<keyof ShippingAddress, string>> = {};
    if (!address.firstName) errs.firstName = "Required";
    if (!address.lastName) errs.lastName = "Required";
    if (!/\S+@\S+\.\S+/.test(address.email))
      errs.email = "Valid email required";
    if (!address.phone) errs.phone = "Required";
    if (!address.address1) errs.address1 = "Required";
    if (!address.city) errs.city = "Required";
    if (!address.state) errs.state = "Required";
    if (!address.zip) errs.zip = "Required";
    return errs;
  };

  const validatePayment = () => {
    const errs: Record<string, string> = {};
    const raw = cardNumber.replace(/\s/g, "");
    if (raw.length < 16) errs.cardNumber = "Enter a valid 16-digit card number";
    if (!cardName.trim()) errs.cardName = "Required";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry))
      errs.cardExpiry = "Format: MM/YY";
    if (cardCvv.length < 3) errs.cardCvv = "3-4 digits required";
    return errs;
  };

  const formatCard = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const handleNextStep = () => {
    if (step === 0) {
      const errs = validateAddress();
      setAddrErrors(errs);
      if (Object.keys(errs).length === 0) setStep(1);
    } else if (step === 1) {
      const errs = validatePayment();
      setPayErrors(errs);
      if (Object.keys(errs).length === 0) setStep(2);
    }
  };

  const fillDemoPayment = () => {
    setCardNumber("4242 4242 4242 4242");
    setCardName(user?.name || "Alex Johnson");
    setCardExpiry("12/28");
    setCardCvv("123");
    setPayErrors({});
  };

  const handlePlaceOrder = async () => {
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 1000));
    const maskedCard = `Visa ending ${cardNumber.slice(-4)}`;
    placeOrder(address, maskedCard);
    navigate("/order-success");
  };

  const OrderSummary = () => (
    <div className="bg-white rounded-2xl p-5 shadow-card">
      <h3 className="font-playfair font-semibold text-charcoal mb-4">
        Order Summary
      </h3>
      <div className="space-y-3 mb-4">
        {cartItems.map((item) => (
          <div
            key={`${item.productId}-${item.size}-${item.color}`}
            className="flex gap-3"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-14 object-cover rounded-lg bg-cream"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold font-jakarta text-charcoal line-clamp-1">
                {item.name}
              </p>
              <p className="text-[10px] font-jakarta text-gray-400">
                {item.color} · {item.size} · Qty {item.quantity}
              </p>
            </div>
            <span className="text-sm font-semibold font-jakarta text-charcoal">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100 pt-3 space-y-1.5">
        <div className="flex justify-between text-xs font-jakarta text-gray-500">
          <span>Subtotal</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xs font-jakarta text-gray-500">
          <span>Shipping</span>
          <span>
            {SHIPPING_COST === 0 ? "Free" : `$${SHIPPING_COST.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between text-xs font-jakarta text-gray-500">
          <span>Tax</span>
          <span>${TAX.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold font-jakarta text-charcoal pt-2 border-t border-gray-100">
          <span>Total</span>
          <span>${TOTAL.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-8 animate-fadeIn">
        <h1 className="font-playfair text-3xl font-bold text-charcoal mb-8">
          Checkout
        </h1>

        {/* Stepper */}
        <div className="flex items-center mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold font-jakarta transition-all duration-300 ${
                    step > i
                      ? "bg-green-500 text-white"
                      : step === i
                        ? "bg-gold text-white"
                        : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {step > i ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span
                  className={`text-sm font-jakarta font-medium ${
                    step === i
                      ? "text-charcoal"
                      : step > i
                        ? "text-green-500"
                        : "text-gray-400"
                  }`}
                >
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-4 w-16 transition-colors duration-300 ${
                    step > i ? "bg-green-500" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <div>
            {/* STEP 1: Shipping */}
            {step === 0 && (
              <div
                className="bg-white rounded-2xl p-6 shadow-card animate-fadeIn"
                data-ocid="checkout.shipping.panel"
              >
                <h2 className="font-playfair text-xl font-bold text-charcoal mb-6">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="font-jakarta text-sm">First Name *</Label>
                    <Input
                      value={address.firstName}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, firstName: e.target.value }))
                      }
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.firstname.input"
                      autoComplete="given-name"
                    />
                    {addrErrors.firstName && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.firstname_error"
                      >
                        {addrErrors.firstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="font-jakarta text-sm">Last Name *</Label>
                    <Input
                      value={address.lastName}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, lastName: e.target.value }))
                      }
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.lastname.input"
                      autoComplete="family-name"
                    />
                    {addrErrors.lastName && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.lastname_error"
                      >
                        {addrErrors.lastName}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="font-jakarta text-sm">Email *</Label>
                    <Input
                      type="email"
                      value={address.email}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, email: e.target.value }))
                      }
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.email.input"
                      autoComplete="email"
                    />
                    {addrErrors.email && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.email_error"
                      >
                        {addrErrors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="font-jakarta text-sm">Phone *</Label>
                    <Input
                      type="tel"
                      value={address.phone}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, phone: e.target.value }))
                      }
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.phone.input"
                      autoComplete="tel"
                    />
                    {addrErrors.phone && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.phone_error"
                      >
                        {addrErrors.phone}
                      </p>
                    )}
                  </div>
                  <div className="col-span-2">
                    <Label className="font-jakarta text-sm">
                      Address Line 1 *
                    </Label>
                    <Input
                      value={address.address1}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, address1: e.target.value }))
                      }
                      placeholder="123 Main Street"
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.address1.input"
                      autoComplete="address-line1"
                    />
                    {addrErrors.address1 && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.address1_error"
                      >
                        {addrErrors.address1}
                      </p>
                    )}
                  </div>
                  <div className="col-span-2">
                    <Label className="font-jakarta text-sm">
                      Address Line 2 (optional)
                    </Label>
                    <Input
                      value={address.address2}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, address2: e.target.value }))
                      }
                      placeholder="Apt, suite, etc."
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.address2.input"
                      autoComplete="address-line2"
                    />
                  </div>
                  <div>
                    <Label className="font-jakarta text-sm">City *</Label>
                    <Input
                      value={address.city}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, city: e.target.value }))
                      }
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.city.input"
                      autoComplete="address-level2"
                    />
                    {addrErrors.city && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.city_error"
                      >
                        {addrErrors.city}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="font-jakarta text-sm">State *</Label>
                    <Input
                      value={address.state}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, state: e.target.value }))
                      }
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.state.input"
                      autoComplete="address-level1"
                    />
                    {addrErrors.state && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.state_error"
                      >
                        {addrErrors.state}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="font-jakarta text-sm">ZIP Code *</Label>
                    <Input
                      value={address.zip}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, zip: e.target.value }))
                      }
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.zip.input"
                      autoComplete="postal-code"
                    />
                    {addrErrors.zip && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.zip_error"
                      >
                        {addrErrors.zip}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="font-jakarta text-sm">Country</Label>
                    <select
                      value={address.country}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, country: e.target.value }))
                      }
                      className="mt-1 w-full border border-input px-3 py-2 rounded-md text-sm font-jakarta focus:outline-none focus:ring-2 focus:ring-ring"
                      data-ocid="checkout.country.select"
                    >
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                      <option>Australia</option>
                      <option>Germany</option>
                    </select>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer mt-4">
                  <input
                    type="checkbox"
                    checked={saveAddress}
                    onChange={(e) => setSaveAddress(e.target.checked)}
                    className="accent-gold"
                  />
                  <span className="text-sm font-jakarta text-gray-600">
                    Save as default address
                  </span>
                </label>
                <button
                  onClick={handleNextStep}
                  className="mt-6 w-full btn-gold py-3.5 rounded-xl font-semibold font-jakarta"
                  data-ocid="checkout.next.primary_button"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* STEP 2: Payment */}
            {step === 1 && (
              <div
                className="bg-white rounded-2xl p-6 shadow-card animate-fadeIn"
                data-ocid="checkout.payment.panel"
              >
                <h2 className="font-playfair text-xl font-bold text-charcoal mb-2">
                  Payment Details
                </h2>
                <p className="text-gray-400 text-xs font-jakarta mb-6 flex items-center gap-1.5">
                  <Lock className="w-3 h-3" /> This is a demo. No real payment
                  is processed.
                </p>

                <button
                  onClick={fillDemoPayment}
                  className="w-full mb-5 py-3 border-2 border-dashed border-gold/40 rounded-xl text-gold font-semibold font-jakarta text-sm hover:bg-gold/5 transition-colors"
                  data-ocid="checkout.demo_pay.button"
                >
                  ⚡ Use Demo Payment (Instant Fill)
                </button>

                <div className="space-y-4">
                  <div>
                    <Label className="font-jakarta text-sm">
                      Card Number *
                    </Label>
                    <Input
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(formatCard(e.target.value))
                      }
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.card_number.input"
                      autoComplete="cc-number"
                    />
                    {payErrors.cardNumber && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.card_number_error"
                      >
                        {payErrors.cardNumber}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label className="font-jakarta text-sm">
                      Cardholder Name *
                    </Label>
                    <Input
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Alex Johnson"
                      className="mt-1 font-jakarta"
                      data-ocid="checkout.card_name.input"
                      autoComplete="cc-name"
                    />
                    {payErrors.cardName && (
                      <p
                        className="text-red-500 text-xs mt-1 font-jakarta"
                        data-ocid="checkout.card_name_error"
                      >
                        {payErrors.cardName}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="font-jakarta text-sm">Expiry *</Label>
                      <Input
                        value={cardExpiry}
                        onChange={(e) =>
                          setCardExpiry(formatExpiry(e.target.value))
                        }
                        placeholder="MM/YY"
                        maxLength={5}
                        className="mt-1 font-jakarta"
                        data-ocid="checkout.card_expiry.input"
                        autoComplete="cc-exp"
                      />
                      {payErrors.cardExpiry && (
                        <p
                          className="text-red-500 text-xs mt-1 font-jakarta"
                          data-ocid="checkout.card_expiry_error"
                        >
                          {payErrors.cardExpiry}
                        </p>
                      )}
                    </div>
                    <div>
                      <Label className="font-jakarta text-sm">CVV *</Label>
                      <Input
                        value={cardCvv}
                        onChange={(e) =>
                          setCardCvv(
                            e.target.value.replace(/\D/g, "").slice(0, 4),
                          )
                        }
                        placeholder="123"
                        maxLength={4}
                        className="mt-1 font-jakarta"
                        data-ocid="checkout.cvv.input"
                        autoComplete="cc-csc"
                      />
                      {payErrors.cardCvv && (
                        <p
                          className="text-red-500 text-xs mt-1 font-jakarta"
                          data-ocid="checkout.cvv_error"
                        >
                          {payErrors.cardCvv}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(0)}
                    className="flex-1 py-3.5 border border-gray-200 rounded-xl font-semibold font-jakarta text-sm text-gray-600 hover:border-gold hover:text-gold transition-colors flex items-center justify-center gap-2"
                    data-ocid="checkout.back.secondary_button"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="flex-1 btn-gold py-3.5 rounded-xl font-semibold font-jakarta"
                    data-ocid="checkout.pay_now.primary_button"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Review */}
            {step === 2 && (
              <div
                className="bg-white rounded-2xl p-6 shadow-card animate-fadeIn"
                data-ocid="checkout.review.panel"
              >
                <h2 className="font-playfair text-xl font-bold text-charcoal mb-6">
                  Review &amp; Confirm
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-cream rounded-xl p-4">
                    <p className="text-xs font-jakarta text-gray-400 uppercase tracking-widest mb-2">
                      Delivery Address
                    </p>
                    <p className="text-sm font-semibold font-jakarta text-charcoal">
                      {address.firstName} {address.lastName}
                    </p>
                    <p className="text-xs font-jakarta text-gray-500">
                      {address.address1}
                      {address.address2 ? `, ${address.address2}` : ""}
                    </p>
                    <p className="text-xs font-jakarta text-gray-500">
                      {address.city}, {address.state} {address.zip}
                    </p>
                    <p className="text-xs font-jakarta text-gray-500">
                      {address.country}
                    </p>
                  </div>
                  <div className="bg-cream rounded-xl p-4">
                    <p className="text-xs font-jakarta text-gray-400 uppercase tracking-widest mb-2">
                      Payment Method
                    </p>
                    <p className="text-sm font-semibold font-jakarta text-charcoal">
                      Visa ending {cardNumber.slice(-4) || "****"}
                    </p>
                    <p className="text-xs font-jakarta text-gray-500">
                      {cardName}
                    </p>
                    <p className="text-xs font-jakarta text-gray-500">
                      Expires {cardExpiry}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-3.5 border border-gray-200 rounded-xl font-semibold font-jakarta text-sm text-gray-600 hover:border-gold hover:text-gold transition-colors flex items-center justify-center gap-2"
                    data-ocid="checkout.review_back.secondary_button"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={placing}
                    className="flex-2 flex-1 btn-gold py-3.5 rounded-xl font-semibold font-jakarta disabled:opacity-70"
                    data-ocid="checkout.place_order.primary_button"
                  >
                    {placing ? (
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
                        Placing Order...
                      </span>
                    ) : (
                      "Place Order"
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Always visible summary */}
          <div className="sticky top-24">
            <OrderSummary />
          </div>
        </div>
      </div>
    </Layout>
  );
}
