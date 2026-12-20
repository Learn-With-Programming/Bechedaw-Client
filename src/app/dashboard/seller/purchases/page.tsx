"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { EmptyState } from '@/components/ui/primitives';
import { api } from '@/lib/api';
import { formatPrice, formatDate } from '@/lib/utils';
import { toast } from 'sonner';

export default function SellerPurchasesPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => api.get('/orders/my').then(r=>setOrders(r.data.data||[])).catch(()=>{}).finally(()=>setLoading(false));
  useEffect(()=>{ load(); },[]);
  const markDelivered = async (id:string) => { try { await api.patch('/orders/'+id+'/status',{status:'delivered'}); toast.success('Marked delivered'); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };
  return (
    <DashboardShell role="seller">
      <DashPage title="My Purchases" subtitle="Orders you placed as a buyer.">
        <div className="card overflow-hidden">
          {loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : orders.length===0 ? <div className="p-6"><EmptyState title="No purchases yet" description="Items you buy will appear here." action={<Link href='/browse' className='btn-primary'>Browse listings</Link>} /></div> : (
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-4 py-3">Order</th><th className="px-4 py-3">Listing</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Payment</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Action</th></tr></thead><tbody>
              {orders.map((o:any)=>(<tr key={o._id} className="border-t border-[#efece7]"><td className="px-4 py-3 font-mono text-xs">{o._id.slice(-8)}</td><td className="px-4 py-3">{o.listingId?.title||'-'}</td><td className="px-4 py-3">{formatPrice(o.amount)}</td><td className="px-4 py-3 capitalize">{o.paymentStatus}</td><td className="px-4 py-3 capitalize">{o.status}</td><td className="px-4 py-3">{formatDate(o.createdAt)}</td><td className="px-4 py-3">{o.status==='shipped' && <button onClick={()=>markDelivered(o._id)} className="text-brand-700 font-medium">Mark delivered</button>}</td></tr>))}
            </tbody></table></div>
          )}
        </div>
      </DashPage>
    </DashboardShell>
  );
}
