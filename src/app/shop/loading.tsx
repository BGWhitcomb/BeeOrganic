export default function ShopLoading() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 sm:py-14">
      <div className="mb-8">
        <div className="h-9 w-40 bg-linen rounded animate-pulse" />
        <div className="h-4 w-20 bg-linen rounded mt-2 animate-pulse" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i}>
            <div className="aspect-square rounded-2xl bg-sand animate-pulse" />
            <div className="h-4 bg-linen rounded mt-3 w-3/4 animate-pulse" />
            <div className="h-3 bg-linen rounded mt-2 w-1/2 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
