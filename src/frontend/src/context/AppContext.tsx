import type React from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: "Processing" | "Shipped" | "Delivered";
  items: CartItem[];
  total: number;
  address: ShippingAddress;
  payment: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

interface AppContextType {
  // Auth
  user: User | null;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  // Cart
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (
    productId: string,
    size: string,
    color: string,
    quantity: number,
  ) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  // Orders
  orders: Order[];
  placeOrder: (address: ShippingAddress, payment: string) => string;
  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const DEMO_USERS: Record<
  string,
  { password: string; user: User; isAdmin: boolean }
> = {
  "demo@digicloth.com": {
    password: "demo123",
    user: { id: "u1", name: "Alex Johnson", email: "demo@digicloth.com" },
    isAdmin: false,
  },
  "admin@digicloth.com": {
    password: "admin123",
    user: { id: "admin", name: "Admin User", email: "admin@digicloth.com" },
    isAdmin: true,
  },
};

// Sample seed orders
const SEED_ORDERS: Order[] = [
  {
    id: "DC-2026-10021",
    date: "2026-03-15",
    status: "Delivered",
    items: [
      {
        productId: "1",
        name: "Linen Structured Blazer",
        price: 189,
        image: "/assets/generated/product-womens-blazer.dim_600x750.jpg",
        size: "M",
        color: "Ivory",
        quantity: 1,
      },
    ],
    total: 198.99,
    address: {
      firstName: "Alex",
      lastName: "Johnson",
      email: "demo@digicloth.com",
      phone: "555-0100",
      address1: "123 Main St",
      city: "New York",
      state: "NY",
      zip: "10001",
      country: "United States",
    },
    payment: "Visa ending 4242",
  },
  {
    id: "DC-2026-10018",
    date: "2026-02-28",
    status: "Delivered",
    items: [
      {
        productId: "9",
        name: "Cashmere Turtleneck",
        price: 219,
        image: "/assets/generated/product-cashmere-turtleneck.dim_600x750.jpg",
        size: "S",
        color: "Camel",
        quantity: 1,
      },
      {
        productId: "8",
        name: "Silk Jacquard Scarf",
        price: 89,
        image: "/assets/generated/product-silk-scarf.dim_600x750.jpg",
        size: "One Size",
        color: "Navy",
        quantity: 1,
      },
    ],
    total: 318.0,
    address: {
      firstName: "Alex",
      lastName: "Johnson",
      email: "demo@digicloth.com",
      phone: "555-0100",
      address1: "123 Main St",
      city: "New York",
      state: "NY",
      zip: "10001",
      country: "United States",
    },
    payment: "Visa ending 4242",
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const [wishlist, setWishlist] = useState<string[]>(["4", "9"]);

  const login = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));
      const record = DEMO_USERS[email.toLowerCase()];
      if (record && record.password === password) {
        setUser(record.user);
        setIsAdmin(record.isAdmin);
        setIsLoading(false);
        return true;
      }
      setIsLoading(false);
      return false;
    },
    [],
  );

  const logout = useCallback(() => {
    setUser(null);
    setIsAdmin(false);
  }, []);

  const addToCart = useCallback((item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (i) =>
          i.productId === item.productId &&
          i.size === item.size &&
          i.color === item.color,
      );
      if (existing) {
        return prev.map((i) =>
          i.productId === item.productId &&
          i.size === item.size &&
          i.color === item.color
            ? { ...i, quantity: i.quantity + item.quantity }
            : i,
        );
      }
      return [...prev, item];
    });
  }, []);

  const removeFromCart = useCallback(
    (productId: string, size: string, color: string) => {
      setCartItems((prev) =>
        prev.filter(
          (i) =>
            !(
              i.productId === productId &&
              i.size === size &&
              i.color === color
            ),
        ),
      );
    },
    [],
  );

  const updateQuantity = useCallback(
    (productId: string, size: string, color: string, quantity: number) => {
      if (quantity <= 0) {
        setCartItems((prev) =>
          prev.filter(
            (i) =>
              !(
                i.productId === productId &&
                i.size === size &&
                i.color === color
              ),
          ),
        );
        return;
      }
      setCartItems((prev) =>
        prev.map((i) =>
          i.productId === productId && i.size === size && i.color === color
            ? { ...i, quantity }
            : i,
        ),
      );
    },
    [],
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const placeOrder = useCallback(
    (address: ShippingAddress, payment: string): string => {
      const orderId = `DC-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      const shipping = cartTotal >= 150 ? 0 : 9.99;
      const tax = cartTotal * 0.08;
      const newOrder: Order = {
        id: orderId,
        date: new Date().toISOString().split("T")[0],
        status: "Processing",
        items: [...cartItems],
        total: cartTotal + shipping + tax,
        address,
        payment,
      };
      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return orderId;
    },
    [cartItems, cartTotal, clearCart],
  );

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  }, []);

  // Expose last order id for success page
  useEffect(() => {
    if (orders.length > 0 && orders[0].status === "Processing") {
      sessionStorage.setItem("lastOrderId", orders[0].id);
    }
  }, [orders]);

  return (
    <AppContext.Provider
      value={{
        user,
        isAdmin,
        isLoading,
        login,
        logout,
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        orders,
        placeOrder,
        wishlist,
        toggleWishlist,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
