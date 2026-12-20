import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-700">404</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-ink">Page not found</h1>
        <p className="mt-3 text-[#6a7a84] leading-7">The page you're looking for doesn't exist or may have been moved.</p>
        <Link href="/" className="btn-primary mt-6">Back to Home</Link>
      </div>
    </div>
  );
}
