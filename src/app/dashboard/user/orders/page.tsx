"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell, DashPage } from "@/components/dashboard/DashboardShell";
import { EmptyState } from "@/components/ui/primitives";
import { api } from "@/lib/api";
import { formatPrice, formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function UserOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => api.get("/orders/my").then(r => setOrders(r.data.data || [])).catch(() => {}).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const markDelivered = async (id: string) => {
    try { await api.patch(`/orders/${id}/status`, { status: "delivered" }); toast.success("Order marked as delivered"); load(); }
    catch (e: any) { toast.error(e?.response?.data?.message || "Failed"); }
  };

  return (
    <DashboardShell role="user">
      <DashPage title="My Orders" subtitle="View and manage your purchases.">
        <div className="card overflow-hidden">
          {loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading orders...</div> : orders.length === 0 ? <div className="p-6"><EmptyState title="No orders yet" description="When you buy an item, it will show up here." action={<Link href="/browse" className="btn-primary">Browse listings</Link>} /></div> : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr>
                  <th className="px-4 py-3 font-medium">Order</th><th className="px-4 py-3 font-medium">Listing</th><th className="px-4 py-3 font-medium">Amount</th><th className="px-4 py-3 font-medium">Payment</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 font-medium">Date</th><th className="px-4 py-3 font-medium">Actions</th>
                </tr></thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id} className="border-t border-[#efece7]">
                      <td className="px-4 py-3 font-mono text-xs">{o._id.slice(-8)}</td>
                      <td className="px-4 py-3">{o.listingId?.title || "Listing"}</td>
                      <td className="px-4 py-3">{formatPrice(o.amount)}</td>
                      <td className="px-4 py-3 capitalize">{o.paymentStatus}</td>
                      <td className="px-4 py-3 capitalize">{o.status}</td>
                      <td className="px-4 py-3">{formatDate(o.createdAt)}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <Link href={`/dashboard/user/orders/${o._id}`} className="text-brand-700 font-medium hover:underline">Details</Link>
                          {o.status === "shipped" && <button onClick={() => markDelivered(o._id)} className="text-brand-700 font-medium hover:underline">Mark delivered</button>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </DashPage>
    </DashboardShell>
  );
}
