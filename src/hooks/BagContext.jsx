import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductById } from "../data/products";

const STORAGE_KEY = "ipanel_bag_v1";
const BagContext = createContext(null);

function readStoredBag() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Defensive filter: drop any lines referencing products that no longer exist.
    return parsed.filter(
      (line) => line && typeof line.productId === "string" && getProductById(line.productId)
    );
  } catch {
    return [];
  }
}

export function BagProvider({ children }) {
  const [lines, setLines] = useState(() => readStoredBag());
  const [toast, setToast] = useState(null);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // localStorage may be unavailable (private browsing, quota) — fail silently,
      // the bag simply won't persist across a refresh in that case.
    }
  }, [lines]);

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  const addItem = useCallback(
    (productId, quantity = 1) => {
      const product = getProductById(productId);
      if (!product) return;
      const safeQty = Math.max(1, Math.floor(Number(quantity) || 1));

      setLines((prev) => {
        const existing = prev.find((l) => l.productId === productId);
        if (existing) {
          return prev.map((l) =>
            l.productId === productId ? { ...l, quantity: l.quantity + safeQty } : l
          );
        }
        return [...prev, { productId, quantity: safeQty }];
      });
      showToast("Added to your bag");
    },
    [showToast]
  );

  const removeItem = useCallback((productId) => {
    setLines((prev) => prev.filter((l) => l.productId !== productId));
  }, []);

  const setQuantity = useCallback((productId, quantity) => {
    const safeQty = Math.floor(Number(quantity));
    setLines((prev) => {
      if (!Number.isFinite(safeQty) || safeQty < 1) {
        return prev.filter((l) => l.productId !== productId);
      }
      return prev.map((l) => (l.productId === productId ? { ...l, quantity: safeQty } : l));
    });
  }, []);

  const incrementItem = useCallback((productId) => {
    setLines((prev) =>
      prev.map((l) => (l.productId === productId ? { ...l, quantity: l.quantity + 1 } : l))
    );
  }, []);

  const decrementItem = useCallback((productId) => {
    setLines((prev) =>
      prev
        .map((l) => (l.productId === productId ? { ...l, quantity: l.quantity - 1 } : l))
        .filter((l) => l.quantity > 0)
    );
  }, []);

  const clearBag = useCallback(() => setLines([]), []);

  const items = useMemo(() => {
    return lines
      .map((line) => {
        const product = getProductById(line.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          image: product.image,
          unitPrice: product.price,
          quantity: line.quantity,
          total: Number((product.price * line.quantity).toFixed(2)),
        };
      })
      .filter(Boolean);
  }, [lines]);

  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const subtotal = useMemo(
    () => Number(items.reduce((sum, i) => sum + i.total, 0).toFixed(2)),
    [items]
  );

  const value = {
    items,
    itemCount,
    subtotal,
    addItem,
    removeItem,
    setQuantity,
    incrementItem,
    decrementItem,
    clearBag,
    toast,
    clearToast,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
  };

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used within a BagProvider");
  return ctx;
}
