import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative bg-sand overflow-hidden">
      {/* Decorative honeycomb SVG — abstract yellow background accent */}
      <HoneycombBackground />

      <div className="relative max-w-6xl mx-auto px-4 py-24 sm:py-32 flex flex-col items-center text-center">
        <span className="inline-block bg-honey text-black text-xs font-semibold px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
          Small-batch · Hand-poured
        </span>

        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-black leading-tight max-w-2xl">
          Candles made
          <br />
          <span className="text-gold">with intention.</span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-charcoal max-w-md leading-relaxed">
          Every Bee Organic candle is hand-poured in small batches using clean,
          organic ingredients — crafted to fill your home with warmth and calm.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href="/shop"
            className="bg-black text-white text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-charcoal transition-colors"
          >
            Shop Candles
          </Link>
          <Link
            href="/about"
            className="border border-black text-black text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-linen transition-colors"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}

function HoneycombBackground() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.07]"
      aria-hidden
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 400 300"
    >
      {/* Tiled honeycomb hexagon grid as abstract decoration */}
      {Array.from({ length: 6 }, (_, row) =>
        Array.from({ length: 8 }, (_, col) => {
          const x = col * 55 + (row % 2 === 0 ? 0 : 27.5);
          const y = row * 48;
          return (
            <polygon
              key={`${row}-${col}`}
              points={`${x + 25},${y + 5} ${x + 50},${y + 17} ${x + 50},${y + 41} ${x + 25},${y + 53} ${x},${y + 41} ${x},${y + 17}`}
              fill="#f2c94c"
            />
          );
        })
      )}
    </svg>
  );
}
