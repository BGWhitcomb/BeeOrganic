import Image from "next/image";
import Link from "next/link";
import { ShopifyProduct } from "@/lib/types";
import { formatPrice } from "@/lib/shopify";

export default function ProductCard({ product }: { product: ShopifyProduct }) {
  const price = product.priceRange.minVariantPrice;

  return (
    <Link
      href={`/products/${product.handle}`}
      className="group block"
      prefetch
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-sand mb-3">
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <HoneycombPlaceholder />
          </div>
        )}
      </div>
      <h3 className="text-sm font-medium text-black group-hover:text-charcoal transition-colors line-clamp-2">
        {product.title}
      </h3>
      <p className="text-sm text-charcoal mt-0.5">
        {formatPrice(price.amount, price.currencyCode)}
      </p>
    </Link>
  );
}

function HoneycombPlaceholder() {
  return (
    <svg
      viewBox="0 0 60 60"
      className="w-16 h-16 text-honey opacity-60"
      fill="currentColor"
      aria-hidden
    >
      <polygon points="30,5 52,17.5 52,42.5 30,55 8,42.5 8,17.5" />
    </svg>
  );
}
