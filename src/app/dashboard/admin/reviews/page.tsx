"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { EmptyState } from '@/components/ui/primitives';
import { api } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => api.get('/reviews').then(r=>setReviews(r.data.data||[])).catch(()=>{}).finally(()=>setLoading(false));
  useEffect(()=>{ load(); },[]);
  const remove = async (id:string) => { if(!confirm('Remove this review?')) return; try { await api.delete('/reviews/'+id); toast.success('Review removed'); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };
  return (
    <DashboardShell role="admin">
      <DashPage title="Manage Reviews" subtitle="View and remove abusive or fraudulent reviews.">
        <div className="card overflow-hidden">{loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : reviews.length===0 ? <div className="p-6"><EmptyState title="No reviews found" /></div> : (
          <div className="divide-y divide-[#efece7]">{reviews.map((r:any)=>(<div key={r._id} className="p-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex items-center gap-3"><p className="font-medium">{r.listingId?.title||'Listing'}</p><span className="text-amber-600 text-sm">{'★'.repeat(r.rating)}</span></div><p className="text-sm text-[#6a7a84]">By {r.reviewerId?.name||'-'} • Seller: {r.sellerId?.name||'-'} • {formatDate(r.createdAt)}</p><p className="mt-2 text-sm text-[#55656f]">{r.comment}</p></div><button onClick={()=>remove(r._id)} className="text-red-700 font-medium text-sm">Remove</button></div>))}</div>
        )}</div>
      </DashPage>
    </DashboardShell>
  );
}
