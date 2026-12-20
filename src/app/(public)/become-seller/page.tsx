"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/primitives";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { toast } from "sonner";
import Link from "next/link";

export default function BecomeSellerPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ businessName: "", businessDescription: "", nidOrDocument: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { router.push("/login?next=/become-seller"); return; }
    setLoading(true);
    try {
      await api.post("/applications", form);
      toast.success("Seller application submitted! Await admin approval.");
      router.push("/dashboard/user/become-seller");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to submit application");
    } finally { setLoading(false); }
  };

  return (
    <div>
      <PageHeader title="Become a Seller" subtitle="Apply to sell on Bechedaw.com. Once approved by admin, you can create listings and manage sales." />
      <div className="container-shell py-12">
        <div className="max-w-2xl card p-8">
          {!user ? (
            <div>
              <p className="text-[#5f6f7a]">You need an account to apply as a seller.</p>
              <div className="mt-4 flex gap-3"><Link href="/register?intent=sell" className="btn-primary">Register as Seller</Link><Link href="/login?next=/become-seller" className="btn-outline">Login</Link></div>
            </div>
          ) : user.role === "seller" && user.sellerStatus === "approved" ? (
            <div>
              <p className="text-brand-800 font-medium">Your seller account is approved.</p>
              <Link href="/dashboard/seller" className="btn-primary mt-4">Go to Seller Dashboard</Link>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="label">Business / seller name</label>
                <input className="input" value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} required minLength={2} />
              </div>
              <div>
                <label className="label">Business description</label>
                <textarea className="input min-h-[120px]" value={form.businessDescription} onChange={(e) => setForm({ ...form, businessDescription: e.target.value })} required minLength={10} />
              </div>
              <div>
                <label className="label">NID / document reference (URL or ID)</label>
                <input className="input" value={form.nidOrDocument} onChange={(e) => setForm({ ...form, nidOrDocument: e.target.value })} required placeholder="Document link or reference number" />
                <p className="mt-1 text-xs text-[#6a7a84]">For demo purposes, you can provide a document URL or reference text.</p>
              </div>
              <button disabled={loading} className="btn-primary">{loading ? "Submitting..." : "Submit Application"}</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
