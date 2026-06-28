import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/shopify-data";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse our full collection of hand-poured organic candles.",
};

export default async function ShopPage() {
  const products = await getProducts(24);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 sm:py-14">
      <div className="mb-8">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-black">
          All Candles
        </h1>
        <p className="text-charcoal mt-2 text-sm">
          {products.length > 0
            ? `${products.length} product${products.length !== 1 ? "s" : ""}`
            : "New candles coming soon."}
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="py-24 flex flex-col items-center text-center gap-3">
      <svg
        viewBox="0 0 60 60"
        className="w-14 h-14 text-honey opacity-70"
        fill="currentColor"
        aria-hidden
      >
        <polygon points="30,5 52,17.5 52,42.5 30,55 8,42.5 8,17.5" />
      </svg>
      <p className="font-heading text-lg font-semibold text-black">
        New candles coming soon
      </p>
      <p className="text-sm text-charcoal max-w-xs">
        We're busy hand-pouring our next batch. Check back soon or follow us on
        social for updates.
      </p>
    </div>
  );
}
