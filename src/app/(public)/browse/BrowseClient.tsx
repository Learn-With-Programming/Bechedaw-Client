"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { api } from "@/lib/api";
import type { Listing, Category } from "@/types";
import { ListingCard, ListingCardSkeleton } from "@/components/listings/ListingCard";
import { EmptyState } from "@/components/ui/primitives";
import { Search, SlidersHorizontal } from "lucide-react";

export default function BrowseClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 12, totalPages: 1 });

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [condition, setCondition] = useState(searchParams.get("condition") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "newest");
  const [page, setPage] = useState(Number(searchParams.get("page") || 1));

  useEffect(() => { api.get("/categories").then(r => setCategories(r.data.data || [])).catch(() => {}); }, []);

  const fetchListings = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (category) params.set("category", category);
      if (condition) params.set("condition", condition);
      if (location) params.set("location", location);
      if (minPrice) params.set("minPrice", minPrice);
      if (maxPrice) params.set("maxPrice", maxPrice);
      if (sort) params.set("sort", sort);
      params.set("page", String(page));
      params.set("limit", "12");
      const res = await api.get(`/listings?${params.toString()}`);
      setListings(res.data.data || []);
      setMeta(res.data.meta || { total: 0, page: 1, limit: 12, totalPages: 1 });
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, [q, category, condition, location, minPrice, maxPrice, sort, page]);

  useEffect(() => { fetchListings(); }, [fetchListings]);

  const applyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    if (condition) params.set("condition", condition);
    if (location) params.set("location", location);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (sort) params.set("sort", sort);
    router.push(`/browse?${params.toString()}`);
  };

  const reset = () => { setQ(""); setCategory(""); setCondition(""); setLocation(""); setMinPrice(""); setMaxPrice(""); setSort("newest"); setPage(1); router.push("/browse"); };

  return (
    <div>
      <div className="border-b border-[#e6e1d9] bg-[#efeae2]">
        <div className="container-shell py-10 sm:py-14">
          <p className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-700">Bechedaw.com</p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-ink">Browse Listings</h1>
          <p className="mt-3 max-w-2xl text-[#5f6f7a] leading-7">Find pre-owned goods from verified community sellers. Use filters to narrow down exactly what you need.</p>
        </div>
      </div>
      <div className="container-shell py-10">
        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          <aside className="card p-5 h-fit lg:sticky lg:top-24">
            <div className="flex items-center gap-2 font-display text-lg font-semibold"><SlidersHorizontal className="h-5 w-5 text-brand-700" /> Filters</div>
            <form onSubmit={applyFilters} className="mt-5 space-y-4">
              <div>
                <label className="label">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7a8791]" />
                  <input value={q} onChange={(e) => setQ(e.target.value)} className="input pl-9" placeholder="Title or description" />
                </div>
              </div>
              <div>
                <label className="label">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="input">
                  <option value="">All categories</option>
                  {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Condition</label>
                <select value={condition} onChange={(e) => setCondition(e.target.value)} className="input">
                  <option value="">Any condition</option>
                  <option value="new">New</option>
                  <option value="like-new">Like New</option>
                  <option value="used">Used</option>
                  <option value="refurbished">Refurbished</option>
                </select>
              </div>
              <div>
                <label className="label">Location</label>
                <input value={location} onChange={(e) => setLocation(e.target.value)} className="input" placeholder="e.g. Dhaka" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Min price</label><input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} type="number" min="0" className="input" placeholder="0" /></div>
                <div><label className="label">Max price</label><input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} type="number" min="0" className="input" placeholder="Any" /></div>
              </div>
              <div>
                <label className="label">Sort by</label>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="input">
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="popular">Most popular (views)</option>
                </select>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="btn-primary flex-1">Apply</button>
                <button type="button" onClick={reset} className="btn-outline">Reset</button>
              </div>
            </form>
          </aside>
          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="text-sm text-[#6a7a84]">{loading ? "Loading..." : `${meta.total} listing${meta.total === 1 ? "" : "s"} found`}</p>
            </div>
            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <ListingCardSkeleton key={i} />)}</div>
            ) : listings.length === 0 ? (
              <EmptyState title="No listings found" description="Try adjusting your filters or search terms." action={<button onClick={reset} className="btn-primary">Clear filters</button>} />
            ) : (
              <>
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{listings.map((l) => <ListingCard key={l._id} listing={l} />)}</div>
                {meta.totalPages > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-2">
                    <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} className="btn-outline">Previous</button>
                    <span className="px-3 text-sm text-[#6a7a84]">Page {meta.page} of {meta.totalPages}</span>
                    <button onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))} disabled={page >= meta.totalPages} className="btn-outline">Next</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
