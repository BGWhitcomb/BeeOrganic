"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingBag } from "./icons";

export default function Header() {
  const { openCart, lineCount } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-linen">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-heading text-xl font-bold text-black tracking-wide"
        >
          Bee Organic
        </Link>

        <nav className="hidden sm:flex items-center gap-8 text-sm font-medium text-charcoal">
          <Link href="/shop" className="hover:text-black transition-colors">
            Shop
          </Link>
          <Link href="/about" className="hover:text-black transition-colors">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/shop"
            className="sm:hidden text-sm font-medium text-charcoal hover:text-black transition-colors"
          >
            Shop
          </Link>
          <button
            onClick={openCart}
            aria-label={`Open cart (${lineCount} items)`}
            className="relative p-2 rounded-full hover:bg-sand transition-colors"
          >
            <ShoppingBag className="w-5 h-5 text-black" />
            {lineCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-honey text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                {lineCount > 9 ? "9+" : lineCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
