"use client";
import { useEffect, useState } from 'react';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { useAuth } from '@/lib/auth-context';
import { api } from '@/lib/api';
import { toast } from 'sonner';

export default function SellerProfilePage() {
  const { user, refresh } = useAuth();
  const [form, setForm] = useState({ name:'', profileImage:'', phone:'', address:'', businessName:'', businessDescription:'' });
  const [saving, setSaving] = useState(false);
  useEffect(()=>{ if(user) setForm({ name:user.name||'', profileImage:user.profileImage||'', phone:user.phone||'', address:user.address||'', businessName:user.businessName||'', businessDescription:user.businessDescription||'' }); },[user]);
  const save = async (e: React.FormEvent) => { e.preventDefault(); setSaving(true); try { await api.patch('/users/me', form); await refresh(); toast.success('Profile updated'); } catch(e:any){ toast.error(e?.response?.data?.message||'Update failed'); } finally { setSaving(false); } };
  return (
    <DashboardShell role="seller">
      <DashPage title="Seller Profile" subtitle="Manage your business and personal details.">
        <div className="card p-6 max-w-2xl"><form onSubmit={save} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div><div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /></div></div>
          <div><label className="label">Profile image URL</label><input className="input" value={form.profileImage} onChange={e=>setForm({...form,profileImage:e.target.value})} /></div>
          <div><label className="label">Address</label><input className="input" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} /></div>
          <div><label className="label">Business name</label><input className="input" value={form.businessName} onChange={e=>setForm({...form,businessName:e.target.value})} /></div>
          <div><label className="label">Business description</label><textarea className="input min-h-[110px]" value={form.businessDescription} onChange={e=>setForm({...form,businessDescription:e.target.value})} /></div>
          <button disabled={saving} className="btn-primary">{saving ? 'Saving...' : 'Save Changes'}</button>
        </form></div>
      </DashPage>
    </DashboardShell>
  );
}
