"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/shopify";
import CartItem from "./CartItem";
import { X } from "./icons";

export default function CartDrawer() {
  const { cart, isOpen, closeCart } = useCart();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const lines = cart?.lines.edges.map((e) => e.node) ?? [];
  const isEmpty = lines.length === 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 flex flex-col shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-linen">
          <h2 className="font-heading text-lg font-semibold">Your Cart</h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="p-1.5 rounded-full hover:bg-sand transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5">
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-12">
              <p className="text-charcoal text-sm">Your cart is empty.</p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="text-sm font-medium underline underline-offset-4 hover:text-charcoal transition-colors"
              >
                Continue shopping
              </Link>
            </div>
          ) : (
            lines.map((line) => <CartItem key={line.id} line={line} />)
          )}
        </div>

        {/* Footer */}
        {!isEmpty && cart && (
          <div className="px-5 py-5 border-t border-linen space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-charcoal">Subtotal</span>
              <span className="font-semibold">
                {formatPrice(
                  cart.cost.subtotalAmount.amount,
                  cart.cost.subtotalAmount.currencyCode
                )}
              </span>
            </div>
            <p className="text-xs text-charcoal">
              Taxes and shipping calculated at checkout.
            </p>
            <a
              href={cart.checkoutUrl}
              className="block w-full bg-honey hover:bg-gold text-black text-sm font-semibold text-center py-3.5 rounded-full transition-colors"
            >
              Checkout
            </a>
            <button
              onClick={closeCart}
              className="block w-full text-center text-sm text-charcoal hover:text-black underline underline-offset-4 transition-colors"
            >
              Continue shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
