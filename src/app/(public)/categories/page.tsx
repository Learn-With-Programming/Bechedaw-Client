"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Category } from "@/types";
import { PageHeader, EmptyState } from "@/components/ui/primitives";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { api.get("/categories").then(r => setCategories(r.data.data || [])).catch(console.error).finally(() => setLoading(false)); }, []);

  return (
    <div>
      <PageHeader title="Categories" subtitle="Browse pre-owned goods by category and find exactly what you're looking for." />
      <div className="container-shell py-10">
        {loading ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({length:6}).map((_,i)=><div key={i} className="h-56 animate-pulse rounded-2xl bg-[#ece7df]" />)}</div>
        : categories.length === 0 ? <EmptyState title="No categories yet" description="Categories will appear here once added by admin." />
        : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link key={c._id} href={`/browse?category=${c._id}`} className="group relative overflow-hidden rounded-2xl border border-[#e6e1d9] min-h-[240px]">
                <img src={c.image || "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80"} alt={c.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16212a]/80 via-[#16212a]/20 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <h2 className="font-display text-2xl font-bold text-white">{c.name}</h2>
                  <p className="mt-1 text-sm text-white/80">{c.description || "Browse listings in this category"}</p>
                </div>
              </Link>
            ))}
          </div>}
      </div>
    </div>
  );
}
