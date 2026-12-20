"use client";
import { useEffect, useState } from "react";
import { DashboardShell, DashPage } from "@/components/dashboard/DashboardShell";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";

export default function BecomeSellerDashboardPage() {
  const { user, refresh } = useAuth();
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ businessName: "", businessDescription: "", nidOrDocument: "" });
  const [submitting, setSubmitting] = useState(false);

  const load = async () => { try { const r = await api.get('/applications/mine'); setApps(r.data.data || []); } catch {} finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setSubmitting(true);
    try { await api.post('/applications', form); toast.success('Application submitted'); setForm({ businessName: '', businessDescription: '', nidOrDocument: '' }); load(); refresh(); }
    catch (e: any) { toast.error(e?.response?.data?.message || 'Failed'); }
    finally { setSubmitting(false); }
  };

  const latest = apps[0];

  return (
    <DashboardShell role="user">
      <DashPage title="Become a Seller" subtitle="Apply to sell on Bechedaw.com. Admin will review your application.">
        {user?.role === 'seller' && user?.sellerStatus === 'approved' ? (
          <div className="card p-6"><p className="text-brand-800 font-medium">Your seller account is approved.</p><a href="/dashboard/seller" className="btn-primary mt-4 inline-flex">Go to Seller Dashboard</a></div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card p-6">
              <h2 className="font-display text-lg font-semibold">Application form</h2>
              <form onSubmit={submit} className="mt-4 space-y-4">
                <div><label className="label">Business / seller name</label><input className="input" value={form.businessName} onChange={e=>setForm({...form,businessName:e.target.value})} required minLength={2} /></div>
                <div><label className="label">Business description</label><textarea className="input min-h-[110px]" value={form.businessDescription} onChange={e=>setForm({...form,businessDescription:e.target.value})} required minLength={10} /></div>
                <div><label className="label">NID / document reference</label><input className="input" value={form.nidOrDocument} onChange={e=>setForm({...form,nidOrDocument:e.target.value})} required /></div>
                <button disabled={submitting} className="btn-primary">{submitting ? 'Submitting...' : 'Submit Application'}</button>
              </form>
            </div>
            <div className="card p-6">
              <h2 className="font-display text-lg font-semibold">Application status</h2>
              {loading ? <p className="mt-4 text-sm text-[#6a7a84]">Loading...</p> : !latest ? <p className="mt-4 text-sm text-[#6a7a84]">No application submitted yet.</p> : (
                <div className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-[#6a7a84]">Status</span><span className="font-medium capitalize">{latest.status}</span></div>
                  <div className="flex justify-between"><span className="text-[#6a7a84]">Business</span><span className="font-medium">{latest.businessName}</span></div>
                  <div><span className="text-[#6a7a84]">Description</span><p className="mt-1">{latest.businessDescription}</p></div>
                  {latest.status === 'pending' && <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-amber-900">Your application is pending admin review.</div>}
                  {latest.status === 'rejected' && <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-red-900">Your application was rejected. You may submit a new one.</div>}
                  {latest.status === 'approved' && <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-emerald-900">Approved! You can now use the seller dashboard.</div>}
                </div>
              )}
            </div>
          </div>
        )}
      </DashPage>
    </DashboardShell>
  );
}
