import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center gap-4">
      <svg
        viewBox="0 0 60 60"
        className="w-16 h-16 text-honey"
        fill="currentColor"
        aria-hidden
      >
        <polygon points="30,5 52,17.5 52,42.5 30,55 8,42.5 8,17.5" opacity="0.3" />
        <polygon points="30,18 42,25 42,39 30,46 18,39 18,25" />
      </svg>
      <h1 className="font-heading text-3xl font-bold text-black">
        Page not found
      </h1>
      <p className="text-charcoal text-sm max-w-xs">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-2 bg-black text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-charcoal transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
