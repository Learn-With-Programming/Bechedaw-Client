"use client";
import { useEffect, useState } from "react";
import { DashboardShell, DashPage } from "@/components/dashboard/DashboardShell";
import { EmptyState } from "@/components/ui/primitives";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default function UserReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get('/reviews/my').then(r => setReviews(r.data.data || [])).catch(() => {}).finally(() => setLoading(false)); }, []);
  return (
    <DashboardShell role="user">
      <DashPage title="My Reviews" subtitle="Reviews you have submitted for delivered orders.">
        <div className="card overflow-hidden">
          {loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : reviews.length === 0 ? <div className="p-6"><EmptyState title="No reviews yet" description="After an order is delivered, you can leave a review from the order details page." /></div> : (
            <div className="divide-y divide-[#efece7]">
              {reviews.map((r) => (
                <div key={r._id} className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium">{r.listingId?.title || 'Listing'}</p>
                      <p className="text-sm text-[#6a7a84]">Seller: {r.sellerId?.name || '-'} • {formatDate(r.createdAt)}</p>
                    </div>
                    <div className="text-amber-600 text-sm">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
                  </div>
                  <p className="mt-2 text-sm text-[#55656f]">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </DashPage>
    </DashboardShell>
  );
}
