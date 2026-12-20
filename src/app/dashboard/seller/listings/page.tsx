"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { DashboardShell, DashPage } from "@/components/dashboard/DashboardShell";
import { EmptyState } from "@/components/ui/primitives";
import { api } from "@/lib/api";
import { formatPrice, formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function SellerListingsPage() {
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => api.get('/listings/seller/mine').then(r => setListings(r.data.data || [])).catch(()=>{}).finally(()=>setLoading(false));
  useEffect(()=>{ load(); },[]);

  const remove = async (id: string) => {
    if (!confirm('Delete this listing? If it has confirmed orders, it will be hidden instead.')) return;
    try { await api.delete('/listings/' + id); toast.success('Listing removed'); load(); } catch (e:any) { toast.error(e?.response?.data?.message || 'Failed'); }
  };

  return (
    <DashboardShell role="seller">
      <DashPage title="My Listings" subtitle="Create and manage your product listings." action={<Link href="/dashboard/seller/listings/create" className="btn-primary">Create Listing</Link>}>
        <div className="card overflow-hidden">
          {loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : listings.length === 0 ? <div className="p-6"><EmptyState title="No listings yet" description="Create your first listing to start selling." action={<Link href="/dashboard/seller/listings/create" className="btn-primary">Create listing</Link>} /></div> : (
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-4 py-3">Title</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Views</th><th className="px-4 py-3">Created</th><th className="px-4 py-3">Actions</th></tr></thead><tbody>
              {listings.map((l:any)=>(<tr key={l._id} className="border-t border-[#efece7]"><td className="px-4 py-3 font-medium">{l.title}</td><td className="px-4 py-3">{formatPrice(l.price)}</td><td className="px-4 py-3 capitalize">{l.status}</td><td className="px-4 py-3">{l.views}</td><td className="px-4 py-3">{formatDate(l.createdAt)}</td><td className="px-4 py-3"><div className="flex gap-3"><Link href={`/dashboard/seller/listings/${l._id}/edit`} className="text-brand-700 font-medium">Edit</Link><button onClick={()=>remove(l._id)} className="text-red-700 font-medium">Delete</button></div></td></tr>))}
            </tbody></table></div>
          )}
        </div>
      </DashPage>
    </DashboardShell>
  );
}
