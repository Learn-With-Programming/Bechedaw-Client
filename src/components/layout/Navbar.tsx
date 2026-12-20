"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, X, Search, ChevronDown, LogOut, LayoutDashboard, Package, ShoppingBag, User as UserIcon } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/browse", label: "Browse Listings" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [q, setQ] = useState("");

  const dashboardHref = user?.role === "admin" ? "/dashboard/admin" : user?.role === "seller" ? "/dashboard/seller" : "/dashboard/user";

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) router.push(`/browse?q=${encodeURIComponent(q.trim())}`);
    else router.push("/browse");
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6e1d9]/80 bg-[#f7f5f1]/92 backdrop-blur">
      <div className="container-shell">
        <div className="flex h-18 min-h-[72px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-300" aria-label="Bechedaw home">
            <BrandLogo priority />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className={cn("rounded-lg px-3 py-2 text-sm font-medium transition-colors", pathname === l.href ? "text-brand-800 bg-brand-50" : "text-[#41535f] hover:text-ink hover:bg-black/5")}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <form onSubmit={onSearch} className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7a8791]" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="h-10 w-56 rounded-lg border border-[#d8d3ca] bg-white pl-9 pr-3 text-sm outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-100" />
            </form>

            {!user ? (
              <div className="flex items-center gap-2">
                <Link href="/login" className="btn-ghost">Login</Link>
                <Link href="/register" className="btn-primary">Register</Link>
              </div>
            ) : (
              <div className="relative">
                <button onClick={() => setProfileOpen((v) => !v)} className="flex items-center gap-2 rounded-lg border border-[#ddd7cd] bg-white px-2 py-1.5 hover:bg-[#faf9f7]">
                  <img src={user.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=267f61&color=fff`} alt={user.name} className="h-8 w-8 rounded-full object-cover" />
                  <span className="max-w-[120px] truncate text-sm font-medium">{user.name.split(" ")[0]}</span>
                  <ChevronDown className="h-4 w-4 text-[#6b7780]" />
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[#e5e1da] bg-white p-1.5 shadow-lg" onMouseLeave={() => setProfileOpen(false)}>
                    <div className="px-3 py-2 border-b border-[#efece7] mb-1">
                      <p className="text-sm font-semibold truncate">{user.name}</p>
                      <p className="text-xs text-[#6a7a84] capitalize">{user.role}{user.role === "seller" && user.sellerStatus ? ` (${user.sellerStatus})` : ""}</p>
                    </div>
                    <Link href={dashboardHref} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#f7f5f1]" onClick={() => setProfileOpen(false)}><LayoutDashboard className="h-4 w-4" />Dashboard</Link>
                    {(user.role === "seller" || user.role === "admin") && <Link href="/dashboard/seller/listings" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#f7f5f1]" onClick={() => setProfileOpen(false)}><Package className="h-4 w-4" />My Listings</Link>}
                    <Link href={user.role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders"} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#f7f5f1]" onClick={() => setProfileOpen(false)}><ShoppingBag className="h-4 w-4" />My Orders</Link>
                    <Link href={user.role === "admin" ? "/dashboard/admin" : user.role === "seller" ? "/dashboard/seller/profile" : "/dashboard/user/profile"} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-[#f7f5f1]" onClick={() => setProfileOpen(false)}><UserIcon className="h-4 w-4" />Profile Settings</Link>
                    <button onClick={async () => { await logout(); setProfileOpen(false); router.push("/"); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-700 hover:bg-red-50"><LogOut className="h-4 w-4" />Logout</button>
                  </div>
                )}
              </div>
            )}
          </div>

          <button className="lg:hidden rounded-lg p-2 hover:bg-black/5" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-[#e6e1d9] py-4 lg:hidden">
            <form onSubmit={onSearch} className="relative mb-4">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7a8791]" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="input pl-9" />
            </form>
            <nav className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={cn("rounded-lg px-3 py-2.5 text-sm font-medium", pathname === l.href ? "bg-brand-50 text-brand-800" : "text-[#41535f]")}>{l.label}</Link>
              ))}
            </nav>
            <div className="mt-4 flex gap-2">
              {!user ? (
                <>
                  <Link href="/login" className="btn-outline flex-1" onClick={() => setOpen(false)}>Login</Link>
                  <Link href="/register" className="btn-primary flex-1" onClick={() => setOpen(false)}>Register</Link>
                </>
              ) : (
                <Link href={dashboardHref} className="btn-primary flex-1" onClick={() => setOpen(false)}>Go to Dashboard</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
