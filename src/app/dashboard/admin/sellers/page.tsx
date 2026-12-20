"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { EmptyState } from '@/components/ui/primitives';
import { api } from '@/lib/api';
import { toast } from 'sonner';

export default function AdminSellersPage() {
  const [sellers, setSellers] = useState<any[]>([]);
  const [apps, setApps] = useState<any[]>([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const load = () => { setLoading(true); Promise.all([
    api.get('/admin/sellers' + (status ? '?status='+status : '')).then(r=>setSellers(r.data.data||[])),
    api.get('/applications?status=pending').then(r=>setApps(r.data.data||[])).catch(()=>{}),
  ]).finally(()=>setLoading(false)); };
  useEffect(()=>{ load(); },[status]);

  const reviewApp = async (id:string, s:'approved'|'rejected') => { try { await api.patch('/applications/'+id+'/review',{status:s}); toast.success('Application '+s); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };
  const setSellerStatus = async (id:string, sellerStatus:string) => { try { await api.patch('/admin/sellers/'+id+'/status',{sellerStatus}); toast.success('Seller updated'); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };

  return (
    <DashboardShell role="admin">
      <DashPage title="Manage Sellers" subtitle="Review applications, approve/reject sellers, and manage seller status.">
        <div className="card p-5 mb-6">
          <h2 className="font-display text-lg font-semibold mb-3">Pending Seller Applications</h2>
          {apps.length===0 ? <p className="text-sm text-[#6a7a84]">No pending applications.</p> : (
            <div className="space-y-3">{apps.map((a:any)=>(<div key={a._id} className="rounded-xl border border-[#efece7] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-medium">{a.businessName}</p><p className="text-sm text-[#6a7a84]">{a.userId?.name} ({a.userId?.email})</p><p className="text-sm text-[#6a7a84] mt-1">{a.businessDescription}</p></div><div className="flex gap-2"><button onClick={()=>reviewApp(a._id,'approved')} className="btn-primary">Approve</button><button onClick={()=>reviewApp(a._id,'rejected')} className="btn-outline text-red-700 border-red-300 hover:bg-red-50">Reject</button></div></div>))}</div>
          )}
        </div>

        <div className="card p-4 mb-4 flex gap-3 items-center">
          <label className="text-sm text-[#6a7a84]">Filter by status</label>
          <select className="input max-w-[200px]" value={status} onChange={e=>setStatus(e.target.value)}><option value="">All</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select>
        </div>
        <div className="card overflow-hidden">
          {loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : sellers.length===0 ? <div className="p-6"><EmptyState title="No sellers found" /></div> : (
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Business</th><th className="px-4 py-3">Seller Status</th><th className="px-4 py-3">Actions</th></tr></thead><tbody>
              {sellers.map((s:any)=>(<tr key={s._id} className="border-t border-[#efece7]"><td className="px-4 py-3 font-medium">{s.name}</td><td className="px-4 py-3">{s.email}</td><td className="px-4 py-3">{s.businessName||'-'}</td><td className="px-4 py-3 capitalize">{s.sellerStatus||'-'}</td><td className="px-4 py-3"><div className="flex gap-2">{s.sellerStatus!=='approved' && <button onClick={()=>setSellerStatus(s._id,'approved')} className="text-brand-700 font-medium">Approve</button>}{s.sellerStatus!=='rejected' && <button onClick={()=>setSellerStatus(s._id,'rejected')} className="text-red-700 font-medium">Reject/Suspend</button>}</div></td></tr>))}
            </tbody></table></div>
          )}
        </div>
      </DashPage>
    </DashboardShell>
  );
}
