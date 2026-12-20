"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import { LayoutDashboard, ShoppingBag, Star, User, Store, Package, PlusCircle, Receipt, Users, FolderTree, CreditCard, BarChart3, MessageSquare, Shield, LogOut } from "lucide-react";

type NavItem = { href: string; label: string; icon: any };

const navByRole: Record<string, NavItem[]> = {
  user: [
    { href: "/dashboard/user", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/user/orders", label: "My Orders", icon: ShoppingBag },
    { href: "/dashboard/user/reviews", label: "My Reviews", icon: Star },
    { href: "/dashboard/user/become-seller", label: "Become a Seller", icon: Store },
    { href: "/dashboard/user/profile", label: "Profile", icon: User },
  ],
  seller: [
    { href: "/dashboard/seller", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/seller/listings", label: "My Listings", icon: Package },
    { href: "/dashboard/seller/listings/create", label: "Create Listing", icon: PlusCircle },
    { href: "/dashboard/seller/sales", label: "My Sales", icon: Receipt },
    { href: "/dashboard/seller/purchases", label: "My Purchases", icon: ShoppingBag },
    { href: "/dashboard/seller/profile", label: "Profile", icon: User },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: BarChart3 },
    { href: "/dashboard/admin/users", label: "Users", icon: Users },
    { href: "/dashboard/admin/sellers", label: "Sellers", icon: Store },
    { href: "/dashboard/admin/listings", label: "Listings", icon: Package },
    { href: "/dashboard/admin/categories", label: "Categories", icon: FolderTree },
    { href: "/dashboard/admin/orders", label: "Orders", icon: ShoppingBag },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: CreditCard },
    { href: "/dashboard/admin/reviews", label: "Reviews", icon: MessageSquare },
  ],
};

export function DashboardShell({ children, role }: { children: React.ReactNode; role: "user" | "seller" | "admin" }) {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (loading) return;
    if (!user) { router.replace("/login?next=" + encodeURIComponent(pathname)); return; }
    if (role === "admin" && user.role !== "admin") { router.replace("/unauthorized"); return; }
    if (role === "seller" && user.role !== "seller" && user.role !== "admin") { router.replace("/unauthorized"); return; }
    if (role === "user" && !user) { router.replace("/login"); return; }
  }, [user, loading, role, router, pathname]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#f7f5f1]"><div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-200 border-t-brand-700" /></div>;
  if (!user) return null;
  if (role === "admin" && user.role !== "admin") return null;
  if (role === "seller" && user.role !== "seller" && user.role !== "admin") return null;

  const items = navByRole[role] || [];
  const title = role === "admin" ? "Admin Dashboard" : role === "seller" ? "Seller Dashboard" : "My Dashboard";

  return (
    <div className="min-h-screen bg-[#f7f5f1]">
      <div className="border-b border-[#e6e1d9] bg-white">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white font-display font-bold">B</div>
            <span className="font-display text-lg font-bold text-ink">Bechedaw<span className="text-brand-700">.com</span></span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-ink">{user.name}</p>
              <p className="text-xs text-[#6a7a84] capitalize">{user.role}{user.sellerStatus ? ` • ${user.sellerStatus}` : ""}</p>
            </div>
            <img src={user.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=267f61&color=fff`} alt="" className="h-9 w-9 rounded-full object-cover border border-[#e6e1d9]" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 py-6">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="card p-4 h-fit lg:sticky lg:top-6">
            <p className="px-3 pb-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#6a7a84]">{title}</p>
            <nav className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors", active ? "bg-brand-50 text-brand-800" : "text-[#4f5f6a] hover:bg-[#f7f5f1] hover:text-ink")}>
                    <Icon className="h-4 w-4" />{item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 border-t border-[#efece7] pt-4 space-y-1">
              <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#4f5f6a] hover:bg-[#f7f5f1]">Home</Link>
              <button onClick={async () => { await logout(); router.push("/"); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-700 hover:bg-red-50"><LogOut className="h-4 w-4" />Logout</button>
            </div>
          </aside>
          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}

export function DashPage({ title, subtitle, children, action }: { title: string; subtitle?: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-[#6a7a84]">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
