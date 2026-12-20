"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CartItem, Product, UserAccount } from "@/types";

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "info" | "error";
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  user: UserAccount | null;
  isCartOpen: boolean;
  isAuthOpen: boolean;
  authMode: "login" | "register";
  toasts: ToastMessage[];
  totalItems: number;
  subtotal: number;
  addToCart: (product: Product, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  openCart: () => void;
  closeCart: () => void;
  openAuth: (mode?: "login" | "register") => void;
  closeAuth: () => void;
  login: (account: UserAccount) => void;
  logout: () => void;
  addToast: (message: string, type?: "success" | "info" | "error") => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_KEY = "tdan_cart_v1";
const WISHLIST_KEY = "tdan_wishlist_v1";
const USER_KEY = "tdan_user_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [user, setUser] = useState<UserAccount | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWishlist = localStorage.getItem(WISHLIST_KEY);
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      const savedUser = localStorage.getItem(USER_KEY);
      if (savedUser) setUser(JSON.parse(savedUser));
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message: string, type: "success" | "info" | "error" = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const addToCart = useCallback(
    (product: Product, quantity = 1, openDrawer = true) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { product, quantity }];
      });
      addToast(`Đã thêm "${product.name}" vào giỏ hàng`, "success");
      if (openDrawer) setIsCartOpen(true);
    },
    [addToast]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      addToast("Đã xóa sản phẩm khỏi giỏ hàng", "info");
    },
    [addToast]
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          addToast(`Đã bỏ "${product.name}" khỏi danh sách yêu thích`, "info");
          return prev.filter((id) => id !== product.id);
        }
        addToast(`Đã thêm "${product.name}" vào yêu thích`, "success");
        return [...prev, product.id];
      });
    },
    [addToast]
  );

  const login = useCallback(
    (account: UserAccount) => {
      setUser(account);
      try {
        localStorage.setItem(USER_KEY, JSON.stringify(account));
      } catch {
        // ignore
      }
      setIsAuthOpen(false);
      addToast(`Chào mừng ${account.name} đến với Thảo Dược An Nhiên!`, "success");
    },
    [addToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(USER_KEY);
    } catch {
      // ignore
    }
    addToast("Đã đăng xuất tài khoản", "info");
  }, [addToast]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.salePrice * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        isCartOpen,
        isAuthOpen,
        authMode,
        toasts,
        totalItems,
        subtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        openAuth: (mode = "login") => {
          setAuthMode(mode);
          setIsAuthOpen(true);
        },
        closeAuth: () => setIsAuthOpen(false),
        login,
        logout,
        addToast,
        removeToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return ctx;
}
