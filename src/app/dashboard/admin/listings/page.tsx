"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { EmptyState } from '@/components/ui/primitives';
import { api } from '@/lib/api';
import { formatPrice } from '@/lib/utils';
import { toast } from 'sonner';

export default function AdminListingsPage() {
  const [listings, setListings] = useState<any[]>([]);
  const [status, setStatus] = useState('');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const load = () => { setLoading(true); const p = new URLSearchParams(); if(status) p.set('status',status); if(q) p.set('q',q); api.get('/admin/listings?'+p.toString()).then(r=>setListings(r.data.data||[])).catch(()=>{}).finally(()=>setLoading(false)); };
  useEffect(()=>{ load(); },[]);

  const moderate = async (id:string, data:any) => { try { await api.patch('/admin/listings/'+id+'/moderate', data); toast.success('Listing updated'); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };
  const remove = async (id:string) => { if(!confirm('Remove this listing?')) return; try { await api.delete('/admin/listings/'+id); toast.success('Listing removed'); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };

  return (
    <DashboardShell role="admin">
      <DashPage title="Manage Listings" subtitle="Approve, reject, feature, or remove listings.">
        <div className="card p-4 mb-4 flex flex-wrap gap-3"><input className="input max-w-xs" placeholder="Search title" value={q} onChange={e=>setQ(e.target.value)} /><select className="input max-w-[180px]" value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="active">Active</option><option value="rejected">Rejected</option><option value="sold">Sold</option></select><button onClick={load} className="btn-primary">Apply</button></div>
        <div className="card overflow-hidden">
          {loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : listings.length===0 ? <div className="p-6"><EmptyState title="No listings found" /></div> : (
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-4 py-3">Title</th><th className="px-4 py-3">Seller</th><th className="px-4 py-3">Price</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Featured</th><th className="px-4 py-3">Actions</th></tr></thead><tbody>
              {listings.map((l:any)=>(<tr key={l._id} className="border-t border-[#efece7]"><td className="px-4 py-3 font-medium">{l.title}</td><td className="px-4 py-3">{l.sellerId?.name||'-'}</td><td className="px-4 py-3">{formatPrice(l.price)}</td><td className="px-4 py-3 capitalize">{l.status}</td><td className="px-4 py-3">{l.isFeatured ? 'Yes':'No'}</td><td className="px-4 py-3"><div className="flex flex-wrap gap-2">{l.status!=='approved' && <button onClick={()=>moderate(l._id,{status:'approved'})} className="text-brand-700 font-medium">Approve</button>}{l.status!=='rejected' && <button onClick={()=>moderate(l._id,{status:'rejected'})} className="text-amber-700 font-medium">Reject</button>}<button onClick={()=>moderate(l._id,{isFeatured:!l.isFeatured})} className="text-sky-700 font-medium">{l.isFeatured?'Unfeature':'Feature'}</button><button onClick={()=>remove(l._id)} className="text-red-700 font-medium">Remove</button></div></td></tr>))}
            </tbody></table></div>
          )}
        </div>
      </DashPage>
    </DashboardShell>
  );
}
