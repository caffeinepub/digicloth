import {
  BarChart2,
  Check,
  DollarSign,
  Edit2,
  LayoutDashboard,
  Package,
  PlusCircle,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { products as initialProducts } from "../data/products";
import type { Product } from "../data/products";

const STATUS_COLORS: Record<string, string> = {
  Processing: "bg-yellow-100 text-yellow-700",
  Shipped: "bg-blue-100 text-blue-700",
  Delivered: "bg-green-100 text-green-700",
};

type AdminTab =
  | "dashboard"
  | "products"
  | "orders"
  | "customers"
  | "analytics"
  | "settings";

const SIDEBAR_ITEMS: { key: AdminTab; label: string; icon: React.ReactNode }[] =
  [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      key: "products",
      label: "Products",
      icon: <Package className="w-4 h-4" />,
    },
    {
      key: "orders",
      label: "Orders",
      icon: <ShoppingCart className="w-4 h-4" />,
    },
    {
      key: "customers",
      label: "Customers",
      icon: <Users className="w-4 h-4" />,
    },
    {
      key: "analytics",
      label: "Analytics",
      icon: <BarChart2 className="w-4 h-4" />,
    },
    {
      key: "settings",
      label: "Settings",
      icon: <Settings className="w-4 h-4" />,
    },
  ];

export default function AdminPage() {
  const { isAdmin, login, orders } = useApp();
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authing, setAuthing] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [productList, setProductList] = useState<Product[]>(initialProducts);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteProductId, setDeleteProductId] = useState<string | null>(null);
  const [orderFilter, setOrderFilter] = useState("All");
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProductName, setNewProductName] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [newProductCategory, setNewProductCategory] = useState("Women");

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthing(true);
    const ok = await login("admin@digicloth.com", passwordInput);
    setAuthing(false);
    if (!ok) setAuthError("Incorrect password. Try: admin123");
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <img
              src="/assets/generated/digicloth-logo-transparent.dim_400x120.png"
              alt="DigiCloth"
              className="h-8 mx-auto object-contain mb-4"
            />
            <p className="text-gray-400 font-jakarta text-sm">
              Admin Access Required
            </p>
          </div>
          <form
            onSubmit={handleAdminLogin}
            className="bg-charcoal-lighter rounded-2xl p-6"
            data-ocid="admin.login.modal"
          >
            <h2 className="font-playfair text-xl font-bold text-white mb-4">
              Admin Login
            </h2>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-charcoal border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl text-sm font-jakarta focus:outline-none focus:border-gold transition-colors mb-3"
              data-ocid="admin.password.input"
              autoComplete="current-password"
            />
            {authError && (
              <p
                className="text-red-400 text-xs mb-3 font-jakarta"
                data-ocid="admin.login.error_state"
              >
                {authError}
              </p>
            )}
            <button
              type="submit"
              disabled={authing}
              className="w-full btn-gold py-3 rounded-xl font-semibold font-jakarta"
              data-ocid="admin.login.submit_button"
            >
              {authing ? "Authenticating..." : "Access Admin Panel"}
            </button>
            <p className="text-gray-500 text-xs font-jakarta mt-3 text-center">
              Demo password: admin123
            </p>
          </form>
        </div>
      </div>
    );
  }

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const filteredOrders =
    orderFilter === "All"
      ? orders
      : orders.filter((o) => o.status === orderFilter);
  const MONTHLY_REVENUE = [
    3200, 4100, 3800, 5200, 4800, 6100, 5400, 7200, 6800, 8100, 7600, 9200,
  ];
  const MAX_REV = Math.max(...MONTHLY_REVENUE);
  const MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const handleDeleteProduct = (id: string) => {
    setProductList((prev) => prev.filter((p) => p.id !== id));
    setDeleteProductId(null);
  };
  const handleSaveEdit = () => {
    if (editingProduct) {
      setProductList((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? editingProduct : p)),
      );
      setEditingProduct(null);
    }
  };
  const handleAddProduct = () => {
    if (!newProductName || !newProductPrice) return;
    const np: Product = {
      id: `p${Date.now()}`,
      name: newProductName,
      category: newProductCategory as "Women" | "Men" | "Accessories",
      price: Number.parseFloat(newProductPrice),
      image: "/assets/generated/product-womens-blazer.dim_600x750.jpg",
      images: ["/assets/generated/product-womens-blazer.dim_600x750.jpg"],
      sizes: ["S", "M", "L"],
      colors: ["Black"],
      rating: 4.5,
      reviews: 0,
      stock: 10,
      description: "New product.",
      details: "Details pending.",
      materials: "TBD",
      shipping: "Standard.",
    };
    setProductList((prev) => [...prev, np]);
    setNewProductName("");
    setNewProductPrice("");
    setShowAddProduct(false);
  };

  return (
    <div className="min-h-screen bg-[#F8F7F5] flex">
      <aside className="w-56 bg-charcoal flex-shrink-0 flex flex-col">
        <div className="p-5 border-b border-white/10">
          <img
            src="/assets/generated/digicloth-logo-transparent.dim_400x120.png"
            alt="DigiCloth"
            className="h-7 object-contain"
          />
          <p className="text-gray-500 text-[10px] font-jakarta mt-1">
            Admin Panel
          </p>
        </div>
        <nav className="flex-1 py-4">
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`w-full flex items-center gap-3 px-5 py-3 text-sm font-jakarta font-medium transition-all duration-200 ${
                activeTab === item.key
                  ? "bg-gold/15 text-gold border-r-2 border-gold"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
              data-ocid={`admin.${item.key}.tab`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between">
          <h1 className="font-playfair font-bold text-charcoal text-xl capitalize">
            {activeTab}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-xs font-jakarta text-gray-400">
              Admin User
            </span>
            <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
          </div>
        </div>

        <div className="p-8">
          {activeTab === "dashboard" && (
            <div className="animate-fadeIn">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                {[
                  {
                    label: "Total Revenue",
                    value: `$${(totalRevenue + 24580).toLocaleString()}`,
                    icon: <DollarSign className="w-5 h-5" />,
                    color: "text-gold",
                  },
                  {
                    label: "Orders",
                    value: String(orders.length + 156),
                    icon: <ShoppingCart className="w-5 h-5" />,
                    color: "text-blue-500",
                  },
                  {
                    label: "Products",
                    value: String(productList.length),
                    icon: <Package className="w-5 h-5" />,
                    color: "text-purple-500",
                  },
                  {
                    label: "Customers",
                    value: "89",
                    icon: <Users className="w-5 h-5" />,
                    color: "text-green-500",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white rounded-2xl p-5 shadow-card"
                  >
                    <div className={`${stat.color} mb-3`}>{stat.icon}</div>
                    <p className="text-2xl font-bold font-playfair text-charcoal">
                      {stat.value}
                    </p>
                    <p className="text-xs font-jakarta text-gray-400 mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-2xl shadow-card p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-playfair font-bold text-charcoal">
                    Recent Orders
                  </h2>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className="text-xs font-jakarta text-gold hover:underline"
                    data-ocid="admin.view_orders.link"
                  >
                    View All
                  </button>
                </div>
                <table className="w-full">
                  <thead>
                    <tr className="text-xs font-jakarta text-gray-400 uppercase tracking-widest">
                      <th className="text-left pb-3">Order ID</th>
                      <th className="text-left pb-3">Date</th>
                      <th className="text-left pb-3">Total</th>
                      <th className="text-left pb-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((o, i) => (
                      <tr
                        key={o.id}
                        className="border-t border-gray-50"
                        data-ocid={`admin.order.item.${i + 1}`}
                      >
                        <td className="py-3 text-sm font-jakarta font-semibold text-charcoal">
                          {o.id}
                        </td>
                        <td className="py-3 text-sm font-jakarta text-gray-500">
                          {o.date}
                        </td>
                        <td className="py-3 text-sm font-jakarta font-semibold text-charcoal">
                          ${o.total.toFixed(2)}
                        </td>
                        <td className="py-3">
                          <span
                            className={`text-xs font-semibold font-jakarta px-2.5 py-1 rounded-full ${STATUS_COLORS[o.status]}`}
                          >
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveTab("products")}
                  className="flex items-center gap-2 btn-gold px-5 py-3 rounded-xl font-semibold font-jakarta text-sm"
                  data-ocid="admin.quick_add_product.button"
                >
                  <PlusCircle className="w-4 h-4" /> Add Product
                </button>
                <button
                  onClick={() => setActiveTab("orders")}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-200 font-semibold font-jakarta text-sm text-gray-600 hover:border-gold hover:text-gold transition-colors"
                  data-ocid="admin.quick_view_orders.button"
                >
                  <ShoppingBag className="w-4 h-4" /> View Orders
                </button>
              </div>
            </div>
          )}

          {activeTab === "products" && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm font-jakarta text-gray-500">
                  {productList.length} products
                </p>
                <button
                  onClick={() => setShowAddProduct(!showAddProduct)}
                  className="btn-gold flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold font-jakarta text-sm"
                  data-ocid="admin.add_product.open_modal_button"
                >
                  <PlusCircle className="w-4 h-4" /> Add Product
                </button>
              </div>
              {showAddProduct && (
                <div
                  className="bg-white rounded-2xl shadow-card p-5 mb-6"
                  data-ocid="admin.add_product.panel"
                >
                  <h3 className="font-playfair font-semibold text-charcoal mb-4">
                    Add New Product
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    <input
                      type="text"
                      value={newProductName}
                      onChange={(e) => setNewProductName(e.target.value)}
                      placeholder="Product name"
                      className="border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold"
                      data-ocid="admin.product_name.input"
                    />
                    <input
                      type="number"
                      value={newProductPrice}
                      onChange={(e) => setNewProductPrice(e.target.value)}
                      placeholder="Price"
                      className="border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold"
                      data-ocid="admin.product_price.input"
                    />
                    <select
                      value={newProductCategory}
                      onChange={(e) => setNewProductCategory(e.target.value)}
                      className="border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold bg-white"
                      data-ocid="admin.product_category.select"
                    >
                      <option>Women</option>
                      <option>Men</option>
                      <option>Accessories</option>
                    </select>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={handleAddProduct}
                      className="btn-gold px-5 py-2 rounded-lg text-sm font-semibold font-jakarta"
                      data-ocid="admin.add_product.confirm_button"
                    >
                      Add Product
                    </button>
                    <button
                      onClick={() => setShowAddProduct(false)}
                      className="px-5 py-2 border border-gray-200 rounded-lg text-sm font-jakarta text-gray-600"
                      data-ocid="admin.add_product.cancel_button"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
              <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <table className="w-full">
                  <thead className="bg-cream">
                    <tr className="text-xs font-jakarta text-gray-400 uppercase tracking-widest">
                      <th className="text-left px-5 py-3">Product</th>
                      <th className="text-left px-3 py-3">Category</th>
                      <th className="text-left px-3 py-3">Price</th>
                      <th className="text-left px-3 py-3">Stock</th>
                      <th className="text-right px-5 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productList.map((p, i) => (
                      <tr
                        key={p.id}
                        className="border-t border-gray-50 hover:bg-cream/30 transition-colors"
                        data-ocid={`admin.product.item.${i + 1}`}
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-10 h-12 object-cover rounded-lg bg-cream"
                            />
                            {editingProduct?.id === p.id ? (
                              <input
                                value={editingProduct.name}
                                onChange={(e) =>
                                  setEditingProduct({
                                    ...editingProduct,
                                    name: e.target.value,
                                  })
                                }
                                className="border border-gold px-2 py-1 rounded text-sm font-jakarta focus:outline-none"
                                data-ocid="admin.edit_name.input"
                              />
                            ) : (
                              <span className="text-sm font-semibold font-jakarta text-charcoal">
                                {p.name}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-3 text-sm font-jakarta text-gray-500">
                          {p.category}
                        </td>
                        <td className="px-3 py-3">
                          {editingProduct?.id === p.id ? (
                            <input
                              type="number"
                              value={editingProduct.price}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  price: Number.parseFloat(e.target.value),
                                })
                              }
                              className="border border-gold px-2 py-1 rounded text-sm font-jakarta w-20 focus:outline-none"
                              data-ocid="admin.edit_price.input"
                            />
                          ) : (
                            <span className="text-sm font-semibold font-jakarta text-gold">
                              ${p.price}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3">
                          {editingProduct?.id === p.id ? (
                            <input
                              type="number"
                              value={editingProduct.stock}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  stock: Number.parseInt(e.target.value),
                                })
                              }
                              className="border border-gold px-2 py-1 rounded text-sm font-jakarta w-16 focus:outline-none"
                              data-ocid="admin.edit_stock.input"
                            />
                          ) : (
                            <span
                              className={`text-xs font-jakarta font-semibold px-2 py-0.5 rounded-full ${p.stock < 5 ? "bg-red-100 text-red-600" : p.stock < 15 ? "bg-yellow-100 text-yellow-600" : "bg-green-100 text-green-600"}`}
                            >
                              {p.stock}
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex items-center justify-end gap-2">
                            {editingProduct?.id === p.id ? (
                              <>
                                <button
                                  onClick={handleSaveEdit}
                                  className="p-1.5 rounded-lg bg-green-100 text-green-600"
                                  data-ocid="admin.save_edit.confirm_button"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => setEditingProduct(null)}
                                  className="p-1.5 rounded-lg bg-gray-100 text-gray-500"
                                  data-ocid="admin.cancel_edit.cancel_button"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => setEditingProduct({ ...p })}
                                  className="p-1.5 rounded-lg bg-blue-50 text-blue-500"
                                  data-ocid="admin.edit_product.edit_button"
                                >
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                {deleteProductId === p.id ? (
                                  <>
                                    <button
                                      onClick={() => handleDeleteProduct(p.id)}
                                      className="p-1.5 rounded-lg bg-red-100 text-red-500"
                                      data-ocid="admin.confirm_delete.confirm_button"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => setDeleteProductId(null)}
                                      className="p-1.5 rounded-lg bg-gray-100 text-gray-500"
                                      data-ocid="admin.cancel_delete.cancel_button"
                                    >
                                      <X className="w-4 h-4" />
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    onClick={() => setDeleteProductId(p.id)}
                                    className="p-1.5 rounded-lg bg-red-50 text-red-400"
                                    data-ocid="admin.delete_product.delete_button"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="animate-fadeIn">
              <div className="flex items-center gap-3 mb-6">
                {["All", "Processing", "Shipped", "Delivered"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setOrderFilter(f)}
                    className={`px-4 py-2 rounded-full text-sm font-jakarta font-medium transition-all ${
                      orderFilter === f
                        ? "bg-gold text-white"
                        : "bg-white text-gray-500 border border-gray-200 hover:border-gold hover:text-gold"
                    }`}
                    data-ocid={`admin.order_filter.${f.toLowerCase()}.tab`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="bg-white rounded-2xl shadow-card overflow-hidden">
                <table className="w-full">
                  <thead className="bg-cream">
                    <tr className="text-xs font-jakarta text-gray-400 uppercase tracking-widest">
                      <th className="text-left px-5 py-3">Order ID</th>
                      <th className="text-left px-3 py-3">Date</th>
                      <th className="text-left px-3 py-3">Customer</th>
                      <th className="text-left px-3 py-3">Items</th>
                      <th className="text-left px-3 py-3">Total</th>
                      <th className="text-left px-3 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="text-center py-8 text-gray-400 font-jakarta text-sm"
                          data-ocid="admin.orders.empty_state"
                        >
                          No orders found.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((o, i) => (
                        <tr
                          key={o.id}
                          className="border-t border-gray-50"
                          data-ocid={`admin.order.row.${i + 1}`}
                        >
                          <td className="px-5 py-3 text-sm font-jakarta font-semibold text-charcoal">
                            {o.id}
                          </td>
                          <td className="px-3 py-3 text-sm font-jakarta text-gray-500">
                            {o.date}
                          </td>
                          <td className="px-3 py-3 text-sm font-jakarta text-gray-600">
                            {o.address.firstName} {o.address.lastName}
                          </td>
                          <td className="px-3 py-3 text-sm font-jakarta text-gray-500">
                            {o.items.length}
                          </td>
                          <td className="px-3 py-3 text-sm font-bold font-jakarta text-charcoal">
                            ${o.total.toFixed(2)}
                          </td>
                          <td className="px-3 py-3">
                            <span
                              className={`text-xs font-semibold font-jakarta px-2.5 py-1 rounded-full ${STATUS_COLORS[o.status]}`}
                            >
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "customers" && (
            <div className="bg-white rounded-2xl shadow-card p-6 animate-fadeIn">
              <p className="text-sm font-jakarta text-gray-500 mb-6">
                89 registered customers
              </p>
              <div className="space-y-3">
                {[
                  {
                    name: "Alex Johnson",
                    email: "demo@digicloth.com",
                    orders: 3,
                    spent: "$706.00",
                  },
                  {
                    name: "Sarah Mitchell",
                    email: "sarah.m@email.com",
                    orders: 7,
                    spent: "$1,284.00",
                  },
                  {
                    name: "James Kaur",
                    email: "j.kaur@email.com",
                    orders: 5,
                    spent: "$867.50",
                  },
                  {
                    name: "Priya Larson",
                    email: "priya.l@email.com",
                    orders: 2,
                    spent: "$348.00",
                  },
                  {
                    name: "Marcus Chen",
                    email: "marcus.c@email.com",
                    orders: 9,
                    spent: "$2,156.00",
                  },
                ].map((c, i) => (
                  <div
                    key={c.email}
                    className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0"
                    data-ocid={`admin.customer.item.${i + 1}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center">
                        <span className="text-gold font-bold text-sm">
                          {c.name[0]}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold font-jakarta text-charcoal">
                          {c.name}
                        </p>
                        <p className="text-xs font-jakarta text-gray-400">
                          {c.email}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold font-jakarta text-charcoal">
                        {c.spent}
                      </p>
                      <p className="text-xs font-jakarta text-gray-400">
                        {c.orders} orders
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="animate-fadeIn space-y-6">
              <div className="bg-white rounded-2xl shadow-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-playfair font-bold text-charcoal">
                    Monthly Revenue
                  </h2>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-jakarta">
                    <TrendingUp className="w-4 h-4" /> +23% YoY
                  </div>
                </div>
                <div className="flex items-end gap-2 h-40">
                  {MONTHLY_REVENUE.map((val, i) => (
                    <div
                      key={i}
                      className="flex-1 flex flex-col items-center gap-1"
                    >
                      <div
                        className="w-full bg-gold/80 rounded-t-md hover:bg-gold transition-colors duration-200"
                        style={{ height: `${(val / MAX_REV) * 140}px` }}
                        title={`$${val.toLocaleString()}`}
                      />
                      <span className="text-[10px] font-jakarta text-gray-400">
                        {MONTHS[i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-card p-6">
                  <h2 className="font-playfair font-bold text-charcoal mb-4">
                    Top Products
                  </h2>
                  <div className="space-y-3">
                    {initialProducts.slice(0, 5).map((p, i) => (
                      <div key={p.id} className="flex items-center gap-3">
                        <span className="text-lg font-bold text-gold/50 w-6 font-playfair">
                          {i + 1}
                        </span>
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-10 h-12 object-cover rounded-lg bg-cream"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-semibold font-jakarta text-charcoal">
                            {p.name}
                          </p>
                          <p className="text-xs font-jakarta text-gray-400">
                            {p.reviews} sold
                          </p>
                        </div>
                        <span className="text-sm font-bold font-jakarta text-gold">
                          ${p.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-card p-6">
                  <h2 className="font-playfair font-bold text-charcoal mb-4">
                    Category Breakdown
                  </h2>
                  <div className="space-y-3">
                    {[
                      { label: "Women", pct: 48, color: "bg-gold" },
                      { label: "Men", pct: 32, color: "bg-charcoal" },
                      { label: "Accessories", pct: 20, color: "bg-cream-dark" },
                    ].map((cat) => (
                      <div key={cat.label}>
                        <div className="flex justify-between text-sm font-jakarta mb-1">
                          <span className="text-charcoal font-medium">
                            {cat.label}
                          </span>
                          <span className="text-gray-400">{cat.pct}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${cat.color} rounded-full`}
                            style={{ width: `${cat.pct}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="bg-white rounded-2xl shadow-card p-6 animate-fadeIn max-w-lg">
              <h2 className="font-playfair text-xl font-bold text-charcoal mb-6">
                Store Settings
              </h2>
              <div className="space-y-5">
                <div>
                  <label className="text-xs font-jakarta text-gray-400 uppercase tracking-widest block mb-1">
                    Store Name
                  </label>
                  <input
                    defaultValue="DigiCloth"
                    className="w-full border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="text-xs font-jakarta text-gray-400 uppercase tracking-widest block mb-1">
                    Store Email
                  </label>
                  <input
                    defaultValue="hello@digicloth.com"
                    type="email"
                    className="w-full border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="text-xs font-jakarta text-gray-400 uppercase tracking-widest block mb-1">
                    Currency
                  </label>
                  <select className="w-full border border-input px-3 py-2 rounded-lg text-sm font-jakarta focus:outline-none focus:border-gold bg-white">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                  </select>
                </div>
                <button
                  className="btn-gold px-6 py-2.5 rounded-xl font-semibold font-jakarta text-sm"
                  data-ocid="admin.settings.save_button"
                >
                  Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
