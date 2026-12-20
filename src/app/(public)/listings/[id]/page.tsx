"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import type { Listing } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";
import { MapPin, Eye, Tag, ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ListingDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);
  const [address, setAddress] = useState("");
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try { const res = await api.get(`/listings/${id}`); setListing(res.data.data); }
      catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    if (id) load();
  }, [id]);

  const buyNow = async () => {
    if (!user) { router.push(`/login?next=/listings/${id}`); return; }
    if (!address.trim()) { toast.error("Please enter a shipping address"); return; }
    setBuying(true);
    try {
      const orderRes = await api.post("/orders", { listingId: id, shippingAddress: address });
      const order = orderRes.data.data;
      const payRes = await api.post("/payments/create-session", { orderId: order._id });
      const url = payRes.data.data?.url;
      if (url) window.location.href = url;
      else router.push(`/dashboard/${user.role === "seller" ? "seller/purchases" : "user/orders"}/${order._id}`);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Could not start checkout");
    } finally { setBuying(false); }
  };

  if (loading) return <div className="container-shell py-16"><div className="h-8 w-48 animate-pulse rounded bg-[#ece7df]" /><div className="mt-6 grid gap-8 lg:grid-cols-2"><div className="aspect-[4/3] animate-pulse rounded-2xl bg-[#ece7df]" /><div className="space-y-4"><div className="h-10 w-3/4 animate-pulse rounded bg-[#ece7df]" /><div className="h-24 animate-pulse rounded bg-[#f0ece6]" /></div></div></div>;
  if (!listing) return <div className="container-shell py-20 text-center"><h1 className="font-display text-2xl font-bold">Listing not found</h1><Link href="/browse" className="btn-primary mt-4">Back to browse</Link></div>;

  const seller: any = listing.sellerId;
  const category: any = listing.categoryId;

  return (
    <div className="container-shell py-10">
      <Link href="/browse" className="inline-flex items-center gap-2 text-sm text-[#5f6f7a] hover:text-ink mb-6"><ArrowLeft className="h-4 w-4" />Back to listings</Link>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-2xl border border-[#e6e1d9] bg-[#efeae2]">
            <img src={listing.images?.[0] || "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=1200&q=80"} alt={listing.title} className="w-full aspect-[4/3] object-cover" />
          </div>
          {listing.images?.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {listing.images.slice(0, 4).map((img, i) => (
                <img key={i} src={img} alt="" className="aspect-square rounded-lg object-cover border border-[#e6e1d9]" />
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            <span className="badge bg-brand-50 text-brand-800 capitalize">{listing.condition}</span>
            <span className="badge bg-[#f3efe8] text-[#55656f] capitalize">{listing.status}</span>
            {category?.name && <span className="badge bg-[#f3efe8] text-[#55656f]">{category.name}</span>}
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-ink">{listing.title}</h1>
          <p className="mt-4 font-display text-3xl font-bold text-brand-800">{formatPrice(listing.price)}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-[#6a7a84]">
            <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{listing.location}</span>
            <span className="inline-flex items-center gap-1.5"><Eye className="h-4 w-4" />{listing.views} views</span>
            {category?.name && <span className="inline-flex items-center gap-1.5"><Tag className="h-4 w-4" />{category.name}</span>}
          </div>

          <div className="mt-6 border-t border-[#e8e3db] pt-6">
            <h2 className="font-display text-lg font-semibold">Description</h2>
            <p className="mt-3 text-sm leading-7 text-[#55656f] whitespace-pre-wrap">{listing.description}</p>
          </div>

          <div className="mt-6 rounded-2xl border border-[#e8e3db] bg-[#fbfaf8] p-5">
            <h3 className="font-display font-semibold">Seller</h3>
            <div className="mt-3 flex items-center gap-3">
              <img src={seller?.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(seller?.name || "Seller")}&background=267f61&color=fff`} alt="" className="h-12 w-12 rounded-full object-cover" />
              <div>
                <p className="font-medium text-ink">{seller?.name || "Seller"}</p>
                <p className="text-sm text-[#6a7a84]">{seller?.businessName || "Community seller"}</p>
              </div>
              <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-brand-700"><ShieldCheck className="h-4 w-4" />Verified platform</span>
            </div>
          </div>

          {listing.status === "approved" || listing.status === "active" ? (
            <div className="mt-6 card p-5">
              <h3 className="font-display font-semibold">Buy this item</h3>
              <p className="mt-1 text-sm text-[#6a7a84]">Enter your shipping address, then proceed to secure payment.</p>
              <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="input mt-4 min-h-[90px]" placeholder="Full shipping address" />
              <button onClick={buyNow} disabled={buying} className="btn-primary w-full mt-4 py-3">
                {buying ? "Processing..." : "Buy Now"}
              </button>
              <p className="mt-3 text-xs text-[#7a8791]">You’ll be redirected to secure Stripe checkout. The final amount is verified on the server.</p>
            </div>
          ) : (
            <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-900">
              This listing is not currently available for purchase (status: {listing.status}).
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
