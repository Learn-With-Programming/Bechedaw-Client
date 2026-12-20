"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { EmptyState } from '@/components/ui/primitives';
import { api } from '@/lib/api';
import { toast } from 'sonner';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);
  const load = () => { setLoading(true); api.get('/admin/users?q=' + encodeURIComponent(q)).then(r=>setUsers(r.data.data||[])).catch(()=>{}).finally(()=>setLoading(false)); };
  useEffect(()=>{ load(); },[]);

  const toggleBan = async (id: string) => { try { await api.patch('/admin/users/'+id+'/ban'); toast.success('User updated'); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };
  const promote = async (id: string) => { try { await api.patch('/admin/users/'+id+'/promote-seller'); toast.success('User promoted to seller'); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };

  return (
    <DashboardShell role="admin">
      <DashPage title="Manage Users" subtitle="View, search, ban/unban, and promote users.">
        <div className="card p-4 mb-4 flex gap-3"><input className="input max-w-sm" placeholder="Search by name or email" value={q} onChange={e=>setQ(e.target.value)} /><button onClick={load} className="btn-primary">Search</button></div>
        <div className="card overflow-hidden">
          {loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : users.length===0 ? <div className="p-6"><EmptyState title="No users found" /></div> : (
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Role</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Actions</th></tr></thead><tbody>
              {users.map((u:any)=>(<tr key={u._id} className="border-t border-[#efece7]"><td className="px-4 py-3 font-medium">{u.name}</td><td className="px-4 py-3">{u.email}</td><td className="px-4 py-3 capitalize">{u.role}</td><td className="px-4 py-3">{u.isBanned ? <span className="text-red-700">Banned</span> : <span className="text-emerald-700">Active</span>}</td><td className="px-4 py-3"><div className="flex gap-3">{u.role!=='admin' && <button onClick={()=>toggleBan(u._id)} className="text-red-700 font-medium">{u.isBanned?'Unban':'Ban'}</button>}{u.role==='user' && <button onClick={()=>promote(u._id)} className="text-brand-700 font-medium">Promote to seller</button>}</div></td></tr>))}
            </tbody></table></div>
          )}
        </div>
      </DashPage>
    </DashboardShell>
  );
}
