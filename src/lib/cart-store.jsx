import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "romys-basket-v1";

export const DELIVERY_FEE = 99;

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [orderType, setOrderType] = useState("delivery");
  const [details, setDetails] = useState({ name: "", phone: "", address: "", notes: "" });
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("basket");
  const [lastOrder, setLastOrder] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) || {};
        if (Array.isArray(saved.items)) {
          setItems(saved.items.filter((line) => line && line.id && Number(line.qty) > 0));
        }
        if (saved.orderType === "delivery" || saved.orderType === "takeaway") {
          setOrderType(saved.orderType);
        }
        if (saved.details && typeof saved.details === "object") {
          setDetails((prev) => ({ ...prev, ...saved.details }));
        }
      }
    } catch {
      // blocked storage should never break the menu
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, orderType, details }));
    } catch {
      // quota or privacy mode — basket still works for this visit
    }
  }, [ready, items, orderType, details]);

  const addItem = useCallback((item) => {
    setItems((prev) => {
      const existing = prev.find((line) => line.id === item.id);
      if (existing) {
        return prev.map((line) => (line.id === item.id ? { ...line, qty: line.qty + 1 } : line));
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1, note: "" }];
    });
  }, []);

  const increment = useCallback((id) => {
    setItems((prev) => prev.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line)));
  }, []);

  const decrement = useCallback((id) => {
    setItems((prev) =>
      prev.map((line) => (line.id === id ? { ...line, qty: Math.max(1, line.qty - 1) } : line))
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const setNote = useCallback((id, note) => {
    setItems((prev) => prev.map((line) => (line.id === id ? { ...line, note } : line)));
  }, []);

  const clearBasket = useCallback(() => setItems([]), []);

  const updateDetails = useCallback((patch) => {
    setDetails((prev) => ({ ...prev, ...patch }));
  }, []);

  const count = items.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = items.reduce((sum, line) => sum + line.qty * line.price, 0);
  const deliveryFee = orderType === "delivery" && subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  const openCart = useCallback(() => {
    setStep("basket");
    setOpen(true);
  }, []);

  const closeCart = useCallback(() => setOpen(false), []);

  const placeOrder = useCallback(() => {
    const reference = `RMY-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const order = { reference, items, orderType, details, subtotal, deliveryFee, total };
    // Single hand-off point: swap this for a real payment + kitchen API call later.
    setLastOrder(order);
    setItems([]);
    setStep("done");
    return order;
  }, [items, orderType, details, subtotal, deliveryFee, total]);

  const value = useMemo(
    () => ({
      items,
      count,
      subtotal,
      deliveryFee,
      total,
      orderType,
      setOrderType,
      details,
      updateDetails,
      open,
      openCart,
      closeCart,
      step,
      setStep,
      addItem,
      increment,
      decrement,
      removeItem,
      setNote,
      clearBasket,
      lastOrder,
      placeOrder,
    }),
    [
      items,
      count,
      subtotal,
      deliveryFee,
      total,
      orderType,
      details,
      updateDetails,
      open,
      openCart,
      closeCart,
      step,
      addItem,
      increment,
      decrement,
      removeItem,
      setNote,
      clearBasket,
      lastOrder,
      placeOrder,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}