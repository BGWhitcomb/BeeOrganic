"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { CartLine } from "@/lib/types";
import { formatPrice } from "@/lib/shopify";
import { Minus, Plus, Trash } from "./icons";

export default function CartItem({ line }: { line: CartLine }) {
  const { updateQuantity, removeItem, isLoading } = useCart();
  const { merchandise, quantity } = line;
  const { product, price } = merchandise;

  return (
    <div className="flex gap-3 py-4 border-b border-linen last:border-0">
      {product.featuredImage && (
        <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-sand flex-shrink-0">
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            className="object-cover"
            sizes="64px"
          />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-black truncate">{product.title}</p>
        {merchandise.title !== "Default Title" && (
          <p className="text-xs text-charcoal mt-0.5">{merchandise.title}</p>
        )}
        <p className="text-sm font-semibold text-black mt-1">
          {formatPrice(price.amount, price.currencyCode)}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => updateQuantity(line.id, quantity - 1)}
            disabled={isLoading}
            aria-label="Decrease quantity"
            className="w-6 h-6 rounded-full border border-linen flex items-center justify-center hover:border-black transition-colors disabled:opacity-40"
          >
            <Minus className="w-3 h-3" />
          </button>
          <span className="text-sm w-5 text-center">{quantity}</span>
          <button
            onClick={() => updateQuantity(line.id, quantity + 1)}
            disabled={isLoading}
            aria-label="Increase quantity"
            className="w-6 h-6 rounded-full border border-linen flex items-center justify-center hover:border-black transition-colors disabled:opacity-40"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
      </div>

      <button
        onClick={() => removeItem(line.id)}
        disabled={isLoading}
        aria-label="Remove item"
        className="self-start p-1 text-charcoal hover:text-black transition-colors disabled:opacity-40"
      >
        <Trash className="w-4 h-4" />
      </button>
    </div>
  );
}
