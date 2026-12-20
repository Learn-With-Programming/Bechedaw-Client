"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell, DashPage } from "@/components/dashboard/DashboardShell";
import { api } from "@/lib/api";
import { toast } from "sonner";

export default function CreateListingPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", imageUrl: "", price: "", categoryId: "", condition: "used", location: "" });
  useEffect(() => { api.get('/categories').then(r=>setCategories(r.data.data||[])).catch(()=>{}); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    try {
      await api.post('/listings', { ...form, price: Number(form.price), images: [form.imageUrl] });
      toast.success('Listing submitted for admin approval');
      router.push('/dashboard/seller/listings');
    } catch (e:any) { toast.error(e?.response?.data?.message || 'Failed to create listing'); }
    finally { setLoading(false); }
  };

  return (
    <DashboardShell role="seller">
      <DashPage title="Create Listing" subtitle="Add a pre-owned product. Listings are reviewed by admin before going public.">
        <div className="card p-6 max-w-3xl">
          <form onSubmit={submit} className="space-y-4">
            <div><label className="label">Title</label><input className="input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required minLength={3} /></div>
            <div><label className="label">Description</label><textarea className="input min-h-[130px]" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} required minLength={10} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">Category</label><select className="input" value={form.categoryId} onChange={e=>setForm({...form,categoryId:e.target.value})} required><option value="">Select category</option>{categories.map((c:any)=><option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
              <div><label className="label">Condition</label><select className="input" value={form.condition} onChange={e=>setForm({...form,condition:e.target.value})}><option value="new">New</option><option value="like-new">Like New</option><option value="used">Used</option><option value="refurbished">Refurbished</option></select></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">Price (BDT)</label><input type="number" min="1" className="input" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} required /></div>
              <div><label className="label">Location</label><input className="input" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} required placeholder="e.g. Dhaka" /></div>
            </div>
            <div><label className="label">Image URL</label><input className="input" value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})} required placeholder="https://..." /></div>
            <button disabled={loading} className="btn-primary">{loading ? 'Submitting...' : 'Submit for Approval'}</button>
          </form>
        </div>
      </DashPage>
    </DashboardShell>
  );
}
