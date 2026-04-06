import { Badge } from "@/components/ui/badge";
import {
  Check,
  Edit2,
  Heart,
  LogOut,
  MapPin,
  Package,
  Settings,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { ProductCard } from "../components/ProductCard";
import { StarRating } from "../components/StarRating";
import { useApp } from "../context/AppContext";
import { products } from "../data/products";
import { Navigate } from "../router";

type ProfileTab = "profile" | "orders" | "addresses" | "wishlist" | "settings";

const STATUS_COLORS: Record<string, string> = {
  Processing: "bg-yellow-100 text-yellow-700",
  Shipped: "bg-blue-100 text-blue-700",
  Delivered: "bg-green-100 text-green-700",
};

export default function ProfilePage() {
  const { user, logout, orders, wishlist } = useApp();
  const [activeTab, setActiveTab] = useState<ProfileTab>("profile");
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editEmail, setEditEmail] = useState(user?.email || "");
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  if (!user) return <Navigate to="/login" replace />;

  const wishlisted = products.filter((p) => wishlist.includes(p.id));
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const NAV_ITEMS: { key: ProfileTab; label: string; icon: React.ReactNode }[] =
    [
      { key: "profile", label: "Profile", icon: <User className="w-4 h-4" /> },
      { key: "orders", label: "Orders", icon: <Package className="w-4 h-4" /> },
      {
        key: "addresses",
        label: "Addresses",
        icon: <MapPin className="w-4 h-4" />,
      },
      {
        key: "wishlist",
        label: "Wishlist",
        icon: <Heart className="w-4 h-4" />,
      },
      {
        key: "settings",
        label: "Settings",
        icon: <Settings className="w-4 h-4" />,
      },
    ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
          {/* Sidebar */}
          <aside>
            <div className="bg-white rounded-2xl shadow-card p-6 mb-4 text-center">
              <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center mx-auto mb-3">
                <span className="font-playfair font-bold text-white text-xl">
                  {initials}
                </span>
              </div>
              <h2 className="font-playfair font-bold text-charcoal">
                {user.name}
              </h2>
              <p className="text-gray-400 text-xs font-jakarta">{user.email}</p>
            </div>

            <div className="bg-white rounded-2xl shadow-card overflow-hidden">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveTab(item.key)}
                  className={`w-full flex items-center gap-3 px-5 py-3.5 text-sm font-jakarta font-medium transition-all duration-200 ${
                    activeTab === item.key
                      ? "admin-nav-active"
                      : "text-gray-600 hover:bg-cream"
                  }`}
                  data-ocid={`profile.${item.key}.tab`}
                >
                  {item.icon} {item.label}
                  {item.key === "orders" && orders.length > 0 && (
                    <span className="ml-auto bg-gold text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {orders.length}
                    </span>
                  )}
                  {item.key === "wishlist" && wishlist.length > 0 && (
                    <span className="ml-auto bg-red-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {wishlist.length}
                    </span>
                  )}
                </button>
              ))}
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-5 py-3.5 text-sm font-jakarta font-medium text-red-400 hover:bg-red-50 transition-colors duration-200 border-t border-gray-50"
                data-ocid="profile.logout.button"
              >
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </aside>

          {/* Main content */}
          <div className="animate-fadeIn">
            {/* Profile tab */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-2xl shadow-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-playfair text-2xl font-bold text-charcoal">
                    My Profile
                  </h2>
                  <button
                    onClick={() => setEditing(!editing)}
                    className="flex items-center gap-2 text-sm font-jakarta font-medium text-gold hover:text-gold-dark transition-colors"
                    data-ocid="profile.edit.button"
                  >
                    <Edit2 className="w-4 h-4" /> {editing ? "Cancel" : "Edit"}
                  </button>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="text-xs font-jakarta text-gray-400 uppercase tracking-widest block mb-1">
                      Full Name
                    </label>
                    {editing ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold"
                        data-ocid="profile.name.input"
                      />
                    ) : (
                      <p className="font-jakarta font-semibold text-charcoal">
                        {user.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs font-jakarta text-gray-400 uppercase tracking-widest block mb-1">
                      Email
                    </label>
                    {editing ? (
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold"
                        data-ocid="profile.email.input"
                      />
                    ) : (
                      <p className="font-jakarta font-semibold text-charcoal">
                        {user.email}
                      </p>
                    )}
                  </div>
                </div>

                {editing && (
                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => setEditing(false)}
                      className="flex-1 btn-gold py-3 rounded-xl font-semibold font-jakarta text-sm flex items-center justify-center gap-2"
                      data-ocid="profile.save.button"
                    >
                      <Check className="w-4 h-4" /> Save Changes
                    </button>
                    <button
                      onClick={() => {
                        setEditing(false);
                        setEditName(user.name);
                        setEditEmail(user.email);
                      }}
                      className="flex-1 py-3 border border-gray-200 rounded-xl font-semibold font-jakarta text-sm text-gray-600 flex items-center justify-center gap-2"
                      data-ocid="profile.cancel.button"
                    >
                      <X className="w-4 h-4" /> Cancel
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Orders tab */}
            {activeTab === "orders" && (
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className="font-playfair text-2xl font-bold text-charcoal mb-6">
                  My Orders
                </h2>
                {orders.length === 0 ? (
                  <div
                    className="text-center py-12"
                    data-ocid="orders.empty_state"
                  >
                    <Package className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                    <p className="font-jakarta text-gray-500">No orders yet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order, i) => (
                      <div
                        key={order.id}
                        className="border border-gray-100 rounded-xl overflow-hidden"
                        data-ocid={`order.item.${i + 1}`}
                      >
                        <button
                          onClick={() =>
                            setExpandedOrder(
                              expandedOrder === order.id ? null : order.id,
                            )
                          }
                          className="w-full flex items-center justify-between p-4 hover:bg-cream transition-colors"
                          data-ocid={`order.toggle.${i + 1}`}
                        >
                          <div className="flex items-center gap-4">
                            <div className="text-left">
                              <p className="font-semibold font-jakarta text-charcoal text-sm">
                                {order.id}
                              </p>
                              <p className="text-xs font-jakarta text-gray-400">
                                {new Date(order.date).toLocaleDateString(
                                  "en-US",
                                  {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  },
                                )}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-xs font-semibold font-jakarta px-2.5 py-1 rounded-full ${STATUS_COLORS[order.status]}`}
                            >
                              {order.status}
                            </span>
                            <span className="font-bold font-jakarta text-charcoal">
                              ${order.total.toFixed(2)}
                            </span>
                          </div>
                        </button>
                        {expandedOrder === order.id && (
                          <div className="border-t border-gray-100 px-4 py-3 bg-cream/50">
                            {order.items.map((item, j) => (
                              <div
                                key={j}
                                className="flex items-center gap-3 py-2"
                              >
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-10 h-12 object-cover rounded-lg bg-cream"
                                />
                                <div className="flex-1">
                                  <p className="text-sm font-semibold font-jakarta text-charcoal">
                                    {item.name}
                                  </p>
                                  <p className="text-xs font-jakarta text-gray-400">
                                    {item.color} · {item.size} · Qty{" "}
                                    {item.quantity}
                                  </p>
                                </div>
                                <span className="text-sm font-jakarta text-charcoal font-semibold">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Addresses tab */}
            {activeTab === "addresses" && (
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className="font-playfair text-2xl font-bold text-charcoal mb-6">
                  Saved Addresses
                </h2>
                <div className="bg-cream rounded-xl p-5 border border-gray-100">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold font-jakarta text-charcoal">
                        {user.name}
                      </p>
                      <p className="text-sm font-jakarta text-gray-500 mt-1">
                        123 Main Street, Apt 4B
                      </p>
                      <p className="text-sm font-jakarta text-gray-500">
                        New York, NY 10001
                      </p>
                      <p className="text-sm font-jakarta text-gray-500">
                        United States
                      </p>
                    </div>
                    <span className="text-xs bg-gold text-white px-2 py-1 rounded-full font-jakarta">
                      Default
                    </span>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button
                      className="text-xs font-jakarta text-gold hover:underline"
                      data-ocid="address.edit.button"
                    >
                      Edit
                    </button>
                    <span className="text-gray-200">|</span>
                    <button
                      className="text-xs font-jakarta text-red-400 hover:underline"
                      data-ocid="address.delete.button"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <button
                  className="mt-4 w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-sm font-jakarta text-gray-400 hover:border-gold hover:text-gold transition-colors"
                  data-ocid="address.add.button"
                >
                  + Add New Address
                </button>
              </div>
            )}

            {/* Wishlist tab */}
            {activeTab === "wishlist" && (
              <div>
                <h2 className="font-playfair text-2xl font-bold text-charcoal mb-6">
                  My Wishlist
                </h2>
                {wishlisted.length === 0 ? (
                  <div
                    className="bg-white rounded-2xl shadow-card p-12 text-center"
                    data-ocid="wishlist.empty_state"
                  >
                    <Heart className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                    <p className="font-jakarta text-gray-500">
                      Your wishlist is empty.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {wishlisted.map((p, i) => (
                      <div key={p.id} data-ocid={`wishlist.item.${i + 1}`}>
                        <ProductCard product={p} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Settings tab */}
            {activeTab === "settings" && (
              <div className="bg-white rounded-2xl shadow-card p-6">
                <h2 className="font-playfair text-2xl font-bold text-charcoal mb-6">
                  Settings
                </h2>

                <div className="space-y-5">
                  <div className="border border-gray-100 rounded-xl p-5">
                    <h3 className="font-semibold font-jakarta text-charcoal mb-3">
                      Change Password
                    </h3>
                    <div className="space-y-3">
                      <input
                        type="password"
                        placeholder="Current password"
                        className="w-full border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold"
                        data-ocid="settings.old_password.input"
                      />
                      <input
                        type="password"
                        placeholder="New password"
                        className="w-full border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold"
                        data-ocid="settings.new_password.input"
                      />
                      <input
                        type="password"
                        placeholder="Confirm new password"
                        className="w-full border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold"
                        data-ocid="settings.confirm_password.input"
                      />
                      <button
                        className="btn-gold px-5 py-2 rounded-lg text-sm font-semibold font-jakarta"
                        data-ocid="settings.change_password.button"
                      >
                        Update Password
                      </button>
                    </div>
                  </div>

                  <div className="border border-gray-100 rounded-xl p-5">
                    <h3 className="font-semibold font-jakarta text-charcoal mb-3">
                      Notifications
                    </h3>
                    <div className="space-y-3">
                      {[
                        "Order updates",
                        "New collections",
                        "Promotions",
                        "Newsletter",
                      ].map((item) => (
                        <label
                          key={item}
                          className="flex items-center justify-between cursor-pointer"
                        >
                          <span className="text-sm font-jakarta text-gray-600">
                            {item}
                          </span>
                          <input
                            type="checkbox"
                            defaultChecked
                            className="accent-gold"
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="border border-red-100 rounded-xl p-5">
                    <h3 className="font-semibold font-jakarta text-red-600 mb-2">
                      Danger Zone
                    </h3>
                    <p className="text-sm font-jakarta text-gray-500 mb-3">
                      Once deleted, your account cannot be recovered.
                    </p>
                    {!deleteConfirm ? (
                      <button
                        onClick={() => setDeleteConfirm(true)}
                        className="px-5 py-2 border border-red-300 text-red-500 text-sm font-jakarta font-medium rounded-lg hover:bg-red-50 transition-colors"
                        data-ocid="settings.delete_account.delete_button"
                      >
                        Delete Account
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            logout();
                          }}
                          className="px-5 py-2 bg-red-500 text-white text-sm font-jakarta font-medium rounded-lg"
                          data-ocid="settings.delete_confirm.confirm_button"
                        >
                          Confirm Delete
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(false)}
                          className="px-5 py-2 border border-gray-200 text-gray-600 text-sm font-jakarta font-medium rounded-lg"
                          data-ocid="settings.delete_cancel.cancel_button"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
