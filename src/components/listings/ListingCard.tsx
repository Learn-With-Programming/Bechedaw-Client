import Link from "next/link";
import { MapPin, Eye, Tag } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Listing } from "@/types";

const conditionStyles: Record<string, string> = {
  "new": "bg-emerald-50 text-emerald-800",
  "like-new": "bg-sky-50 text-sky-800",
  "used": "bg-amber-50 text-amber-800",
  "refurbished": "bg-violet-50 text-violet-800",
};

export function ListingCard({ listing }: { listing: Listing }) {
  const category = typeof listing.categoryId === "object" ? listing.categoryId?.name : "";
  return (
    <Link href={`/listings/${listing._id}`} className="card group flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#efeae2]">
        <img src={listing.images?.[0] || "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=80"} alt={listing.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className={`badge ${conditionStyles[listing.condition] || "bg-gray-100 text-gray-700"}`}>{listing.condition}</span>
        </div>
        {listing.isFeatured && <span className="absolute right-3 top-3 badge bg-brand-700 text-white">Featured</span>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-snug text-ink line-clamp-2">{listing.title}</h3>
        </div>
        <p className="mt-2 text-sm text-[#6a7a84] line-clamp-2">{listing.description}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="font-display text-xl font-bold text-brand-800">{formatPrice(listing.price)}</p>
          {category && <span className="inline-flex items-center gap-1 text-xs text-[#6a7a84]"><Tag className="h-3.5 w-3.5" />{category}</span>}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#efece7] pt-3 text-xs text-[#6a7a84]">
          <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{listing.location}</span>
          <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{listing.views} views</span>
        </div>
        <div className="mt-4">
          <span className="btn-primary w-full text-center">View Details</span>
        </div>
      </div>
    </Link>
  );
}

export function ListingCardSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-[#ece7df]" />
      <div className="p-4 space-y-3">
        <div className="h-5 w-3/4 rounded bg-[#ece7df]" />
        <div className="h-4 w-full rounded bg-[#f0ece6]" />
        <div className="h-4 w-2/3 rounded bg-[#f0ece6]" />
        <div className="h-8 w-1/3 rounded bg-[#ece7df]" />
      </div>
    </div>
  );
}
