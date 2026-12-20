"use client";
import { useEffect, useState } from "react";
import { DashboardShell, DashPage } from "@/components/dashboard/DashboardShell";
import { StatCard, EmptyState } from "@/components/ui/primitives";
import { api } from "@/lib/api";
import { formatPrice, formatDate } from "@/lib/utils";
import { ShoppingBag, DollarSign, Heart, Star } from "lucide-react";
import Link from "next/link";

export default function UserDashboard() {
  const [orders, setOrders] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/orders/my").then(r => setOrders(r.data.data || [])).catch(() => {}),
      api.get("/reviews/my").then(r => setReviews(r.data.data || [])).catch(() => {}),
      api.get("/users/me/wishlist").then(r => setWishlist(r.data.data || [])).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  const totalSpent = orders.filter(o => o.paymentStatus === "paid").reduce((s, o) => s + (o.amount || 0), 0);

  return (
    <DashboardShell role="user">
      <DashPage title="Dashboard Overview" subtitle="Track your orders, spending, and activity.">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total Orders" value={loading ? "..." : orders.length} icon={<ShoppingBag className="h-5 w-5" />} />
          <StatCard label="Total Spent" value={loading ? "..." : formatPrice(totalSpent)} icon={<DollarSign className="h-5 w-5" />} />
          <StatCard label="Wishlist Items" value={loading ? "..." : wishlist.length} icon={<Heart className="h-5 w-5" />} />
          <StatCard label="Reviews Given" value={loading ? "..." : reviews.length} icon={<Star className="h-5 w-5" />} />
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold">Recent Orders</h2>
              <Link href="/dashboard/user/orders" className="text-sm text-brand-700 font-medium">View all</Link>
            </div>
            {orders.length === 0 ? <EmptyState title="No orders yet" description="Your purchases will appear here." action={<Link href="/browse" className="btn-primary">Browse listings</Link>} /> : (
              <div className="space-y-3">
                {orders.slice(0, 5).map((o) => (
                  <Link key={o._id} href={`/dashboard/user/orders/${o._id}`} className="flex items-center justify-between gap-4 rounded-xl border border-[#efece7] p-3 hover:bg-[#faf9f7]">
                    <div className="min-w-0">
                      <p className="font-medium text-sm truncate">{o.listingId?.title || "Listing"}</p>
                      <p className="text-xs text-[#6a7a84]">{formatDate(o.createdAt)} • {formatPrice(o.amount)}</p>
                    </div>
                    <span className="badge bg-[#f3efe8] text-[#55656f] capitalize">{o.status}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold">Recent Reviews</h2>
              <Link href="/dashboard/user/reviews" className="text-sm text-brand-700 font-medium">View all</Link>
            </div>
            {reviews.length === 0 ? <EmptyState title="No reviews yet" description="Review delivered orders to help the community." /> : (
              <div className="space-y-3">
                {reviews.slice(0, 5).map((r) => (
                  <div key={r._id} className="rounded-xl border border-[#efece7] p-3">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-sm truncate">{r.listingId?.title || "Listing"}</p>
                      <span className="text-sm text-amber-600">{"★".repeat(r.rating)}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#6a7a84] line-clamp-2">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DashPage>
    </DashboardShell>
  );
}
