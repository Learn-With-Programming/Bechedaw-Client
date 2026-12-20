"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { EmptyState } from '@/components/ui/primitives';
import { api } from '@/lib/api';
import { formatPrice, formatDate } from '@/lib/utils';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('');
  const load = () => { setLoading(true); const p=new URLSearchParams(); if(status) p.set('status',status); if(paymentStatus) p.set('paymentStatus',paymentStatus); api.get('/orders?'+p.toString()).then(r=>setOrders(r.data.data||[])).catch(()=>{}).finally(()=>setLoading(false)); };
  useEffect(()=>{ load(); },[]);
  return (
    <DashboardShell role="admin">
      <DashPage title="Manage Orders" subtitle="View and filter all platform orders.">
        <div className="card p-4 mb-4 flex flex-wrap gap-3"><select className="input max-w-[180px]" value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option><option value="pending">Pending</option><option value="confirmed">Confirmed</option><option value="shipped">Shipped</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option><option value="refunded">Refunded</option></select><select className="input max-w-[180px]" value={paymentStatus} onChange={e=>setPaymentStatus(e.target.value)}><option value="">All payments</option><option value="unpaid">Unpaid</option><option value="paid">Paid</option><option value="failed">Failed</option><option value="refunded">Refunded</option></select><button onClick={load} className="btn-primary">Filter</button></div>
        <div className="card overflow-hidden">{loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : orders.length===0 ? <div className="p-6"><EmptyState title="No orders found" /></div> : (
          <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-4 py-3">Order</th><th className="px-4 py-3">Listing</th><th className="px-4 py-3">Buyer</th><th className="px-4 py-3">Seller</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Payment</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th></tr></thead><tbody>
            {orders.map((o:any)=>(<tr key={o._id} className="border-t border-[#efece7]"><td className="px-4 py-3 font-mono text-xs">{o._id.slice(-8)}</td><td className="px-4 py-3">{o.listingId?.title||'-'}</td><td className="px-4 py-3">{o.buyerId?.name||'-'}</td><td className="px-4 py-3">{o.sellerId?.name||'-'}</td><td className="px-4 py-3">{formatPrice(o.amount)}</td><td className="px-4 py-3 capitalize">{o.paymentStatus}</td><td className="px-4 py-3 capitalize">{o.status}</td><td className="px-4 py-3">{formatDate(o.createdAt)}</td></tr>))}
          </tbody></table></div>
        )}</div>
      </DashPage>
    </DashboardShell>
  );
}
