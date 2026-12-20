"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { api } from '@/lib/api';
import { toast } from 'sonner';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [form, setForm] = useState({ name:'', description:'', image:'', isActive:true });
  const [loading, setLoading] = useState(true);
  const load = () => api.get('/categories/all').then(r=>setCategories(r.data.data||[])).catch(()=>{}).finally(()=>setLoading(false));
  useEffect(()=>{ load(); },[]);

  const create = async (e: React.FormEvent) => { e.preventDefault(); try { await api.post('/categories', form); toast.success('Category created'); setForm({name:'',description:'',image:'',isActive:true}); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };
  const toggle = async (c:any) => { try { await api.patch('/categories/'+c._id, { isActive: !c.isActive }); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };
  const remove = async (id:string) => { if(!confirm('Delete this category?')) return; try { await api.delete('/categories/'+id); toast.success('Deleted'); load(); } catch(e:any){ toast.error(e?.response?.data?.message||'Failed'); } };

  return (
    <DashboardShell role="admin">
      <DashPage title="Manage Categories" subtitle="Create and manage product categories.">
        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <div className="card p-6 h-fit"><h2 className="font-display text-lg font-semibold mb-4">Add category</h2><form onSubmit={create} className="space-y-4"><div><label className="label">Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div><div><label className="label">Description</label><textarea className="input" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div><div><label className="label">Image URL</label><input className="input" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} /></div><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isActive} onChange={e=>setForm({...form,isActive:e.target.checked})} /> Active</label><button className="btn-primary">Create</button></form></div>
          <div className="card overflow-hidden">{loading ? <div className="p-8 text-sm text-[#6a7a84]">Loading...</div> : <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-[#faf9f7] text-left text-[#6a7a84]"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Active</th><th className="px-4 py-3">Actions</th></tr></thead><tbody>{categories.map((c:any)=>(<tr key={c._id} className="border-t border-[#efece7]"><td className="px-4 py-3"><div className="font-medium">{c.name}</div><div className="text-xs text-[#6a7a84]">{c.description}</div></td><td className="px-4 py-3">{c.isActive?'Yes':'No'}</td><td className="px-4 py-3"><div className="flex gap-3"><button onClick={()=>toggle(c)} className="text-brand-700 font-medium">{c.isActive?'Disable':'Enable'}</button><button onClick={()=>remove(c._id)} className="text-red-700 font-medium">Delete</button></div></td></tr>))}</tbody></table></div>}</div>
        </div>
      </DashPage>
    </DashboardShell>
  );
}
