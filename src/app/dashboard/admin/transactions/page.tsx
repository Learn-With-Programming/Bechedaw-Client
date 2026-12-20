"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { EmptyState } from '@/components/ui/primitives';
import { api } from '@/lib/api';
import { formatPrice, formatDate } from '@/lib/utils';

export default function AdminTransactionsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(()=>{ api.get('/admin/transactions').then(r=>setItems(r.data.data||[])).catch(()=>{}).finally(()=>setLoading(false)); },[]);
  return (
    <DashboardShell role="admin">
      <DashPage title="Manage Transactions" subtitle="All payment transactions across the platform.">
        <div className="card overflow-hidden">{loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : items.length===0 ? <div className="p-6"><EmptyState title="No transactions found" /></div> : (
          <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-4 py-3">Transaction</th><th className="px-4 py-3">Order</th><th className="px-4 py-3">Buyer</th><th className="px-4 py-3">Seller</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Method</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th></tr></thead><tbody>
            {items.map((p:any)=>(<tr key={p._id} className="border-t border-[#efece7]"><td className="px-4 py-3 font-mono text-xs">{p.transactionId?.slice(-12)||p._id.slice(-8)}</td><td className="px-4 py-3 font-mono text-xs">{p.orderId?._id?.slice(-8)||'-'}</td><td className="px-4 py-3">{p.orderId?.buyerId?.name||'-'}</td><td className="px-4 py-3">{p.orderId?.sellerId?.name||'-'}</td><td className="px-4 py-3">{formatPrice(p.amount)}</td><td className="px-4 py-3 uppercase text-xs">{p.method}</td><td className="px-4 py-3 capitalize">{p.status}</td><td className="px-4 py-3">{formatDate(p.createdAt)}</td></tr>))}
          </tbody></table></div>
        )}</div>
      </DashPage>
    </DashboardShell>
  );
}
