"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { EmptyState } from '@/components/ui/primitives';
import { api } from '@/lib/api';
import { formatPrice, formatDate } from '@/lib/utils';
import { toast } from 'sonner';

export default function SellerSalesPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => api.get('/orders/seller').then(r => setOrders(r.data.data || [])).catch(()=>{}).finally(()=>setLoading(false));
  useEffect(()=>{ load(); },[]);

  const updateStatus = async (id: string, status: string) => {
    try { await api.patch('/orders/' + id + '/status', { status }); toast.success('Order updated'); load(); } catch(e:any){ toast.error(e?.response?.data?.message || 'Failed'); }
  };

  return (
    <DashboardShell role="seller">
      <DashPage title="My Sales" subtitle="Orders received for your listings.">
        <div className="card overflow-hidden">
          {loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : orders.length === 0 ? <div className="p-6"><EmptyState title="No sales yet" description="When buyers purchase your listings, orders will appear here." /></div> : (
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-4 py-3">Order</th><th className="px-4 py-3">Listing</th><th className="px-4 py-3">Buyer</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Payment</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Action</th></tr></thead><tbody>
              {orders.map((o:any)=>(<tr key={o._id} className="border-t border-[#efece7]"><td className="px-4 py-3 font-mono text-xs">{o._id.slice(-8)}</td><td className="px-4 py-3">{o.listingId?.title||'-'}</td><td className="px-4 py-3"><div>{o.buyerId?.name||'-'}</div><div className="text-xs text-[#6a7a84]">{o.buyerId?.email||''}</div></td><td className="px-4 py-3">{formatPrice(o.amount)}</td><td className="px-4 py-3 capitalize">{o.paymentStatus}</td><td className="px-4 py-3 capitalize">{o.status}</td><td className="px-4 py-3">{formatDate(o.createdAt)}</td><td className="px-4 py-3">{o.status==='confirmed' && <button onClick={()=>updateStatus(o._id,'shipped')} className="text-brand-700 font-medium">Mark shipped</button>}{o.status==='shipped' && <span className="text-[#6a7a84]">Awaiting delivery</span>}</td></tr>))}
            </tbody></table></div>
          )}
        </div>
      </DashPage>
    </DashboardShell>
  );
}
