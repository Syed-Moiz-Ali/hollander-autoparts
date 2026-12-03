import { createContext, useContext, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { Product, Filters } from "@/lib/catalog";
type CartItem = { id: string; quantity: number };
type MarketState = {
  wishlist: string[];
  cart: CartItem[];
  recent: Filters[];
  toggleWish: (id: string) => void;
  addCart: (p: Product) => void;
  updateQuantity: (id: string, n: number) => void;
  clearCart: () => void;
  saveSearch: (f: Filters) => void;
};
const MarketContext = createContext<MarketState | null>(null);
export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [recent, setRecent] = useState<Filters[]>([]);
  const toggleWish = (id: string) =>
    setWishlist((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  const addCart = (p: Product) => {
    setCart((old) =>
      old.some((x) => x.id === p.id)
        ? old.map((x) => (x.id === p.id ? { ...x, quantity: x.quantity + 1 } : x))
        : [...old, { id: p.id, quantity: 1 }],
    );
    toast.success("Added to inquiry cart", { description: p.name });
  };
  const updateQuantity = (id: string, n: number) =>
    setCart((old) =>
      n < 1
        ? old.filter((x) => x.id !== id)
        : old.map((x) => (x.id === id ? { ...x, quantity: n } : x)),
    );
  const saveSearch = (f: Filters) => setRecent((old) => [f, ...old].slice(0, 4));
  return (
    <MarketContext.Provider
      value={{
        wishlist,
        cart,
        recent,
        toggleWish,
        addCart,
        updateQuantity,
        clearCart: () => setCart([]),
        saveSearch,
      }}
    >
      {children}
    </MarketContext.Provider>
  );
}
export function useMarketplace() {
  const state = useContext(MarketContext);
  if (!state) throw new Error("Marketplace context is missing");
  return state;
}
