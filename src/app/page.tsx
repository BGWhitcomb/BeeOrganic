import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/shopify-data";

export default async function HomePage() {
  const allProducts = await getProducts(8);
  const featured = allProducts.slice(0, 4);

  return (
    <>
      <HeroSection />

      {/* Featured products */}
      <section className="max-w-6xl mx-auto px-4 py-16 sm:py-20">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-black">
            Featured Candles
          </h2>
          <Link
            href="/shop"
            className="text-sm font-medium text-charcoal hover:text-black underline underline-offset-4 transition-colors"
          >
            View all
          </Link>
        </div>

        {featured.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <ProductGridPlaceholder count={4} />
        )}
      </section>

      {/* About teaser */}
      <section className="bg-sand">
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-20 grid sm:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-xs font-semibold tracking-widest uppercase text-charcoal">
              Our Story
            </span>
            <h2 className="font-heading text-3xl font-bold text-black mt-2 mb-4">
              Made by hand,
              <br />
              made with care.
            </h2>
            <p className="text-charcoal leading-relaxed max-w-sm">
              Bee Organic started as a passion for creating clean, beautiful
              candles from home. Every pour is intentional — made with organic
              waxes, pure essential oils, and a whole lot of love.
            </p>
            <Link
              href="/about"
              className="inline-block mt-6 border border-black text-black text-sm font-semibold px-7 py-3 rounded-full hover:bg-linen transition-colors"
            >
              Learn more
            </Link>
          </div>

          {/* Decorative abstract hex */}
          <div className="hidden sm:flex items-center justify-center">
            <svg viewBox="0 0 200 220" className="w-48 h-48 text-honey" fill="currentColor" aria-hidden>
              <polygon points="100,10 185,57.5 185,152.5 100,200 15,152.5 15,57.5" opacity="0.15" />
              <polygon points="100,30 165,67.5 165,142.5 100,180 35,142.5 35,67.5" opacity="0.25" />
              <polygon points="100,55 140,77.5 140,132.5 100,155 60,132.5 60,77.5" opacity="0.5" />
            </svg>
          </div>
        </div>
      </section>

      {/* Social / QR CTA */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="font-heading text-2xl font-bold text-black mb-3">
          Ready to find your scent?
        </h2>
        <p className="text-charcoal mb-6 text-sm">
          Browse our full collection and find your next favorite candle.
        </p>
        <Link
          href="/shop"
          className="inline-block bg-honey hover:bg-gold text-black text-sm font-semibold px-10 py-4 rounded-full transition-colors"
        >
          Shop All Candles
        </Link>
      </section>
    </>
  );
}

function ProductGridPlaceholder({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>
          <div className="aspect-square rounded-2xl bg-sand animate-pulse" />
          <div className="h-4 bg-linen rounded mt-3 w-3/4 animate-pulse" />
          <div className="h-3 bg-linen rounded mt-2 w-1/2 animate-pulse" />
        </div>
      ))}
    </div>
  );
}
