"use client";
import { useEffect, useState } from "react";
import { DashboardShell, DashPage } from "@/components/dashboard/DashboardShell";
import { StatCard, EmptyState } from "@/components/ui/primitives";
import { api } from "@/lib/api";
import { formatPrice, formatDate } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { Package, ShoppingBag, DollarSign, Clock } from "lucide-react";
import Link from "next/link";

export default function SellerDashboard() {
  const { user } = useAuth();
  const [listings, setListings] = useState<any[]>([]);
  const [sales, setSales] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/listings/seller/mine').then(r => setListings(r.data.data || [])).catch(() => {}),
      api.get('/orders/seller').then(r => setSales(r.data.data || [])).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  if (user?.role === 'seller' && user?.sellerStatus !== 'approved') {
    return (
      <DashboardShell role="seller">
        <DashPage title="Seller Dashboard" subtitle="Your seller account status">
          <div className="card p-8 max-w-2xl">
            <h2 className="font-display text-xl font-semibold">Seller approval pending</h2>
            <p className="mt-2 text-[#5f6f7a]">Your seller account is currently <span className="font-semibold capitalize">{user.sellerStatus || 'pending'}</span>. You can browse and buy products, but you cannot create listings until an admin approves your account.</p>
            <div className="mt-5 flex gap-3"><Link href="/browse" className="btn-primary">Browse Listings</Link><Link href="/dashboard/user" className="btn-outline">Go to Buyer Dashboard</Link></div>
          </div>
        </DashPage>
      </DashboardShell>
    );
  }

  const active = listings.filter(l => ['approved','active'].includes(l.status)).length;
  const pending = listings.filter(l => l.status === 'pending').length;
  const sold = listings.filter(l => l.status === 'sold').length;
  const revenue = sales.filter(o => o.paymentStatus === 'paid').reduce((s,o)=>s+(o.amount||0),0);
  const pendingShipments = sales.filter(o => o.status === 'confirmed').length;

  return (
    <DashboardShell role="seller">
      <DashPage title="Seller Dashboard" subtitle="Manage your listings, sales, and performance." action={<Link href="/dashboard/seller/listings/create" className="btn-primary">Create Listing</Link>}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Listings (Active/Pending/Sold)" value={loading ? '...' : `${active} / ${pending} / ${sold}`} icon={<Package className="h-5 w-5" />} />
          <StatCard label="Total Orders Received" value={loading ? '...' : sales.length} icon={<ShoppingBag className="h-5 w-5" />} />
          <StatCard label="Total Sales Revenue" value={loading ? '...' : formatPrice(revenue)} icon={<DollarSign className="h-5 w-5" />} />
          <StatCard label="Pending Shipments" value={loading ? '...' : pendingShipments} icon={<Clock className="h-5 w-5" />} />
        </div>

        <div className="mt-8 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold">Recent Orders</h2>
            <Link href="/dashboard/seller/sales" className="text-sm text-brand-700 font-medium">View all</Link>
          </div>
          {sales.length === 0 ? <EmptyState title="No sales yet" description="Orders for your listings will appear here." /> : (
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-3 py-2">Listing</th><th className="px-3 py-2">Buyer</th><th className="px-3 py-2">Amount</th><th className="px-3 py-2">Status</th><th className="px-3 py-2">Date</th></tr></thead><tbody>
              {sales.slice(0,6).map((o:any)=>(<tr key={o._id} className="border-t border-[#efece7]"><td className="px-3 py-2">{o.listingId?.title||'Listing'}</td><td className="px-3 py-2">{o.buyerId?.name||'-'}</td><td className="px-3 py-2">{formatPrice(o.amount)}</td><td className="px-3 py-2 capitalize">{o.status}</td><td className="px-3 py-2">{formatDate(o.createdAt)}</td></tr>))}
            </tbody></table></div>
          )}
        </div>
      </DashPage>
    </DashboardShell>
  );
}
