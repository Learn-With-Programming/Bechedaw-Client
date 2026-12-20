import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-[#f7f5f1] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-sm font-semibold tracking-[0.16em] uppercase text-red-700">403</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-ink">Unauthorized access</h1>
        <p className="mt-3 text-[#6a7a84] leading-7">You don't have permission to view this page. Please log in with the correct account.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn-outline">Go Home</Link>
          <Link href="/login" className="btn-primary">Login</Link>
        </div>
      </div>
    </div>
  );
}
