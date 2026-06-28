"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
} from "react";
import {
  addToCart,
  createCart,
  getCart,
  removeCartLine,
  updateCartLine,
} from "@/lib/shopify-actions";
import { ShopifyCart } from "@/lib/types";

const CART_ID_KEY = "bee_organic_cart_id";

interface CartState {
  cartId: string | null;
  cart: ShopifyCart | null;
  isOpen: boolean;
  isLoading: boolean;
}

type CartAction =
  | { type: "SET_CART"; cart: ShopifyCart; cartId: string }
  | { type: "SET_LOADING"; loading: boolean }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "SET_CART":
      return {
        ...state,
        cart: action.cart,
        cartId: action.cartId,
        isLoading: false,
      };
    case "SET_LOADING":
      return { ...state, isLoading: action.loading };
    case "OPEN_CART":
      return { ...state, isOpen: true };
    case "CLOSE_CART":
      return { ...state, isOpen: false };
    default:
      return state;
  }
}

interface CartContextValue extends CartState {
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  openCart: () => void;
  closeCart: () => void;
  lineCount: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    cartId: null,
    cart: null,
    isOpen: false,
    isLoading: false,
  });

  useEffect(() => {
    const stored = localStorage.getItem(CART_ID_KEY);
    if (!stored) return;
    getCart(stored).then((cart) => {
      if (cart) {
        dispatch({ type: "SET_CART", cart, cartId: stored });
      } else {
        localStorage.removeItem(CART_ID_KEY);
      }
    });
  }, []);

  const ensureCart = useCallback(async (): Promise<string> => {
    if (state.cartId) return state.cartId;
    const cart = await createCart();
    localStorage.setItem(CART_ID_KEY, cart.id);
    dispatch({ type: "SET_CART", cart, cartId: cart.id });
    return cart.id;
  }, [state.cartId]);

  const addItem = useCallback(
    async (variantId: string, quantity = 1) => {
      dispatch({ type: "SET_LOADING", loading: true });
      try {
        const cartId = await ensureCart();
        const cart = await addToCart(cartId, [
          { merchandiseId: variantId, quantity },
        ]);
        dispatch({ type: "SET_CART", cart, cartId });
        dispatch({ type: "OPEN_CART" });
      } finally {
        dispatch({ type: "SET_LOADING", loading: false });
      }
    },
    [ensureCart]
  );

  const updateQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      if (!state.cartId) return;
      dispatch({ type: "SET_LOADING", loading: true });
      try {
        if (quantity <= 0) {
          const cart = await removeCartLine(state.cartId, lineId);
          dispatch({ type: "SET_CART", cart, cartId: state.cartId });
        } else {
          const cart = await updateCartLine(state.cartId, lineId, quantity);
          dispatch({ type: "SET_CART", cart, cartId: state.cartId });
        }
      } finally {
        dispatch({ type: "SET_LOADING", loading: false });
      }
    },
    [state.cartId]
  );

  const removeItem = useCallback(
    async (lineId: string) => {
      if (!state.cartId) return;
      dispatch({ type: "SET_LOADING", loading: true });
      try {
        const cart = await removeCartLine(state.cartId, lineId);
        dispatch({ type: "SET_CART", cart, cartId: state.cartId });
      } finally {
        dispatch({ type: "SET_LOADING", loading: false });
      }
    },
    [state.cartId]
  );

  const openCart = useCallback(() => dispatch({ type: "OPEN_CART" }), []);
  const closeCart = useCallback(() => dispatch({ type: "CLOSE_CART" }), []);

  const lineCount = state.cart?.totalQuantity ?? 0;

  return (
    <CartContext.Provider
      value={{
        ...state,
        addItem,
        updateQuantity,
        removeItem,
        openCart,
        closeCart,
        lineCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
