"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { DashboardShell, DashPage } from '@/components/dashboard/DashboardShell';
import { api } from '@/lib/api';
import { toast } from 'sonner';

export default function EditListingPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', imageUrl: '', price: '', categoryId: '', condition: 'used', location: '' });

  useEffect(() => {
    Promise.all([api.get('/categories'), api.get('/listings/' + id)])
      .then(([c, l]) => {
        setCategories(c.data.data || []);
        const d = l.data.data;
        setForm({ title: d.title || '', description: d.description || '', imageUrl: d.images?.[0] || '', price: String(d.price || ''), categoryId: d.categoryId?._id || d.categoryId || '', condition: d.condition || 'used', location: d.location || '' });
      })
      .catch(() => toast.error('Failed to load listing'))
      .finally(() => setLoading(false));
  }, [id]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.patch('/listings/' + id, { title: form.title, description: form.description, images: [form.imageUrl], price: Number(form.price), categoryId: form.categoryId, condition: form.condition, location: form.location });
      toast.success('Listing updated');
      router.push('/dashboard/seller/listings');
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Update failed');
    } finally { setSaving(false); }
  };

  return (
    <DashboardShell role="seller">
      <DashPage title="Edit Listing" subtitle="Update your listing details.">
        {loading ? <div className='card p-8 text-sm text-[#6a7a84]'>Loading...</div> : (
          <div className='card p-6 max-w-3xl'>
            <form onSubmit={submit} className='space-y-4'>
              <div><label className='label'>Title</label><input className='input' value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required /></div>
              <div><label className='label'>Description</label><textarea className='input min-h-[130px]' value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required /></div>
              <div className='grid gap-4 sm:grid-cols-2'>
                <div><label className='label'>Category</label><select className='input' value={form.categoryId} onChange={e => setForm({ ...form, categoryId: e.target.value })} required><option value=''>Select category</option>{categories.map((c: any) => <option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
                <div><label className='label'>Condition</label><select className='input' value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })}><option value='new'>New</option><option value='like-new'>Like New</option><option value='used'>Used</option><option value='refurbished'>Refurbished</option></select></div>
              </div>
              <div className='grid gap-4 sm:grid-cols-2'>
                <div><label className='label'>Price (BDT)</label><input type='number' min='1' className='input' value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required /></div>
                <div><label className='label'>Location</label><input className='input' value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} required /></div>
              </div>
              <div><label className='label'>Image URL</label><input className='input' value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} required /></div>
              <button disabled={saving} className='btn-primary'>{saving ? 'Saving...' : 'Save Changes'}</button>
            </form>
          </div>
        )}
      </DashPage>
    </DashboardShell>
  );
}
