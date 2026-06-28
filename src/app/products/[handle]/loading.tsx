export default function ProductLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 sm:py-14">
      <div className="grid sm:grid-cols-2 gap-10 lg:gap-16">
        <div className="space-y-3">
          <div className="aspect-square rounded-2xl bg-sand animate-pulse" />
          <div className="flex gap-2">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="w-14 h-14 rounded-lg bg-linen animate-pulse" />
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <div className="h-8 w-3/4 bg-linen rounded animate-pulse" />
          <div className="h-6 w-1/3 bg-linen rounded animate-pulse" />
          <div className="h-12 w-full bg-honey/30 rounded-full animate-pulse" />
          <div className="space-y-2 pt-4">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="h-4 bg-linen rounded animate-pulse" style={{ width: `${70 - i * 10}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
