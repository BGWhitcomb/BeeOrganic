import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind Bee Organic — hand-poured candles made at home with love and clean ingredients.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-14 sm:py-20">
      {/* Header */}
      <div className="text-center mb-14">
        <span className="text-xs font-semibold tracking-widest uppercase text-charcoal">
          Our Story
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-black mt-3">
          Made at home,
          <br />
          made for you.
        </h1>
      </div>

      <div className="space-y-8 text-charcoal leading-relaxed">
        <p>
          Bee Organic started the way most good things do — out of a love for
          something simple and beautiful. Hand-pouring candles became a creative
          outlet, a way to slow down and make something tangible, something that
          fills a room with warmth and calm.
        </p>

        <p>
          Every candle is made in small batches using clean, organic waxes and
          pure essential oils. No synthetic fragrances. No fillers. Just honest
          ingredients chosen with care, poured by hand, and finished with
          intention.
        </p>

        <div className="bg-sand rounded-2xl px-8 py-8 border border-linen">
          <p className="font-heading text-lg font-semibold text-black mb-2">
            What &ldquo;organic&rdquo; means to us
          </p>
          <p className="text-sm">
            It's not just about ingredients. It's about the process — taking
            time, making thoughtfully, not cutting corners. Bee Organic candles
            are an expression of that philosophy in every pour.
          </p>
        </div>

        <p>
          Whether you found us through a QR code, on social media, or from a
          friend — welcome. We're glad you're here. Browse the shop and find
          your scent.
        </p>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/shop"
          className="inline-block bg-honey hover:bg-gold text-black text-sm font-semibold px-10 py-4 rounded-full transition-colors"
        >
          Shop All Candles
        </Link>
      </div>
    </div>
  );
}
