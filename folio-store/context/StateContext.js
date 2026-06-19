import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import toast from 'react-hot-toast';

const StateContext = createContext();

const STORAGE_KEY = 'folio-cart';

export function StateContextProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalQuantities, setTotalQuantities] = useState(0);
  const [showCart, setShowCart] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load any saved cart on first render (client-side only).
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setCartItems(parsed.cartItems || []);
        setTotalPrice(parsed.totalPrice || 0);
        setTotalQuantities(parsed.totalQuantities || 0);
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  // Persist cart whenever it changes.
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ cartItems, totalPrice, totalQuantities })
    );
  }, [cartItems, totalPrice, totalQuantities, hydrated]);

  const onAdd = (product, quantity) => {
    const existing = cartItems.find((item) => item._id === product._id);

    setTotalPrice((prev) => prev + product.price * quantity);
    setTotalQuantities((prev) => prev + quantity);

    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }

    toast.success(`${product.name} added to bag`);
  };

  const onRemove = (product) => {
    const found = cartItems.find((item) => item._id === product._id);
    setTotalPrice((prev) => prev - found.price * found.quantity);
    setTotalQuantities((prev) => prev - found.quantity);
    setCartItems(cartItems.filter((item) => item._id !== product._id));
  };

  const toggleCartItemQuantity = (id, action) => {
    const found = cartItems.find((item) => item._id === id);
    if (!found) return;

    if (action === 'inc') {
      setCartItems(
        cartItems.map((item) =>
          item._id === id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
      setTotalPrice((prev) => prev + found.price);
      setTotalQuantities((prev) => prev + 1);
    }

    if (action === 'dec') {
      if (found.quantity <= 1) return;
      setCartItems(
        cartItems.map((item) =>
          item._id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
      setTotalPrice((prev) => prev - found.price);
      setTotalQuantities((prev) => prev - 1);
    }
  };

  const resetCart = () => {
    setCartItems([]);
    setTotalPrice(0);
    setTotalQuantities(0);
  };

  return (
    <StateContext.Provider
      value={{
        cartItems,
        totalPrice,
        totalQuantities,
        showCart,
        setShowCart,
        onAdd,
        onRemove,
        toggleCartItemQuantity,
        resetCart,
      }}
    >
      {children}
    </StateContext.Provider>
  );
}

export const useStateContext = () => useContext(StateContext);
