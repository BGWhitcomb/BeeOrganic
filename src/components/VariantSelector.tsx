"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { ShopifyProduct, ShopifyProductVariant } from "@/lib/types";
import { formatPrice } from "@/lib/shopify";

export default function VariantSelector({ product }: { product: ShopifyProduct }) {
  const { addItem, isLoading } = useCart();

  const variants = product.variants.edges.map((e) => e.node);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        product.options.map((o) => [o.name, o.values[0]])
      )
  );

  const selectedVariant = findVariant(variants, selectedOptions);
  const price = selectedVariant?.price ?? product.priceRange.minVariantPrice;
  const available = selectedVariant?.availableForSale ?? false;

  function selectOption(name: string, value: string) {
    setSelectedOptions((prev) => ({ ...prev, [name]: value }));
  }

  async function handleAddToCart() {
    if (!selectedVariant || !available) return;
    await addItem(selectedVariant.id);
  }

  return (
    <div className="space-y-5">
      {/* Options */}
      {product.options
        .filter((o) => !(o.values.length === 1 && o.values[0] === "Default Title"))
        .map((option) => (
          <div key={option.id}>
            <p className="text-sm font-medium text-black mb-2">{option.name}</p>
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => {
                const isSelected = selectedOptions[option.name] === value;
                return (
                  <button
                    key={value}
                    onClick={() => selectOption(option.name, value)}
                    className={`px-4 py-2 text-sm rounded-full border transition-colors ${
                      isSelected
                        ? "bg-black text-white border-black"
                        : "bg-white text-black border-linen hover:border-black"
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

      {/* Price */}
      <p className="text-2xl font-semibold text-black">
        {formatPrice(price.amount, price.currencyCode)}
      </p>

      {/* Add to cart */}
      <button
        onClick={handleAddToCart}
        disabled={!available || isLoading}
        className="w-full bg-honey hover:bg-gold disabled:bg-linen disabled:text-charcoal text-black font-semibold py-4 rounded-full transition-colors text-sm tracking-wide"
      >
        {isLoading
          ? "Adding…"
          : !available
          ? "Out of Stock"
          : "Add to Cart"}
      </button>
    </div>
  );
}

function findVariant(
  variants: ShopifyProductVariant[],
  selected: Record<string, string>
): ShopifyProductVariant | undefined {
  return variants.find((v) =>
    v.selectedOptions.every((o) => selected[o.name] === o.value)
  );
}
