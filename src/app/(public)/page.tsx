"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  BadgeCheck,
  CreditCard,
  Star,
  Bot,
  Search,
  MapPin,
  Tag,
} from "lucide-react";
import { api } from "@/lib/api";
import type { Listing, Category } from "@/types";
import {
  ListingCard,
  ListingCardSkeleton,
} from "@/components/listings/ListingCard";
import { SectionHeading } from "@/components/ui/primitives";

const howSteps = [
  {
    n: "01",
    title: "Create your account",
    desc: "Register as a buyer or seller in minutes. Sellers get verified by admin for a trusted marketplace.",
  },
  {
    n: "02",
    title: "List or browse products",
    desc: "Post your pre-owned items with photos and details, or discover great deals using smart search and filters.",
  },
  {
    n: "03",
    title: "Complete secure payment",
    desc: "Buy with confidence through secure online payment. Transactions are verified and tracked end to end.",
  },
  {
    n: "04",
    title: "Receive & review",
    desc: "Get your product, mark the order delivered, and leave a review to help the community.",
  },
];

const benefits = [
  {
    icon: BadgeCheck,
    title: "Verified Sellers",
    desc: "Every seller is reviewed and approved by admins before they can list products.",
  },
  {
    icon: ShieldCheck,
    title: "Moderated Listings",
    desc: "Listings go through approval so the marketplace stays safe and relevant.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    desc: "Payments are processed securely and verified server-side before orders are confirmed.",
  },
  {
    icon: Star,
    title: "Community Reviews",
    desc: "Real ratings and reviews from completed orders build trust across the platform.",
  },
  {
    icon: Bot,
    title: "AI Shopping Assistant",
    desc: "Bechedaw Assistant helps you find the right product using real marketplace data.",
  },
];

const testimonials = [
  {
    name: "Nadia Rahman",
    role: "Buyer, Dhaka",
    quote:
      "I found a like-new laptop at half the price. The seller verification made me feel safe buying from someone new.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80",
  },
  {
    name: "Tanvir Hasan",
    role: "Seller, Chattogram",
    quote:
      "Listing my old furniture was simple. The approval process keeps the platform clean and buyers actually trust it.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
  },
  {
    name: "Farzana Akter",
    role: "Buyer, Sylhet",
    quote:
      "The filters and AI assistant helped me find exactly what I needed within my budget. Smooth experience.",
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=120&q=80",
  },
];

export default function HomePage() {
  const [featured, setFeatured] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [lRes, cRes] = await Promise.all([
          api.get("/listings?limit=8&sort=newest"),
          api.get("/categories"),
        ]);
        const items = lRes.data.data || [];
        setFeatured(
          items
            .filter((i: Listing) => i.isFeatured)
            .concat(items.filter((i: Listing) => !i.isFeatured))
            .slice(0, 4),
        );
        setCategories((cRes.data.data || []).slice(0, 6));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#efeae2]">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #cfc6b8 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="container-shell relative grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-brand-800 border border-[#ddd7cd]">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" /> Trusted
              local marketplace
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
              Give great things
              <span className="block text-brand-700">a second life.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-[#5f6f7a] sm:text-lg">
              Bechedaw.com connects your community to buy and sell pre-owned
              goods safely. Verified sellers, moderated listings, secure
              payments — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/register?intent=sell"
                className="btn-primary px-6 py-3"
              >
                Start Selling <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/browse" className="btn-outline px-6 py-3">
                Explore Listings
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-8 text-sm">
              <div>
                <p className="font-display text-2xl font-bold text-ink">
                  Verified
                </p>
                <p className="text-[#6a7a84]">Seller accounts</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ink">
                  Secure
                </p>
                <p className="text-[#6a7a84]">Online payments</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-ink">Real</p>
                <p className="text-[#6a7a84]">Community reviews</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#ddd7cd] bg-white p-3 shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80"
                alt="People exchanging goods in a friendly marketplace"
                className="h-[420px] w-full rounded-2xl object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 sm:py-20">
        <div className="container-shell">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Featured listings"
              title="Fresh finds from the community"
              subtitle="Discover quality pre-owned products listed by verified sellers across Bangladesh."
            />
            <Link href="/browse" className="btn-outline self-start">
              View all listings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <ListingCardSkeleton key={i} />
              ))
            ) : featured.length > 0 ? (
              featured.map((l) => <ListingCard key={l._id} listing={l} />)
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-[#d8d3ca] bg-white p-10 text-center text-[#6a7a84]">
                No listings yet. Be the first to{" "}
                <Link
                  href="/register?intent=sell"
                  className="text-brand-700 font-semibold underline"
                >
                  start selling
                </Link>
                .
              </div>
            )}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-16 sm:py-20 border-y border-[#e8e3db]">
        <div className="container-shell">
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="Simple, safe, and community-first"
            subtitle="From listing to delivery, Bechedaw.com keeps every step clear and trustworthy."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {howSteps.map((s) => (
              <div
                key={s.n}
                className="rounded-2xl border border-[#e8e3db] bg-[#fbfaf8] p-6"
              >
                <div className="font-display text-3xl font-bold text-brand-200">
                  {s.n}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#5f6f7a]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="py-16 sm:py-20">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Popular categories"
            title="Browse by what you need"
            subtitle="Find pre-owned goods across the categories people use most."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {(categories.length
              ? categories
              : ([
                  {
                    _id: "1",
                    name: "Electronics",
                    image:
                      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80",
                    description: "Gadgets & devices",
                  },
                  {
                    _id: "2",
                    name: "Furniture",
                    image:
                      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
                    description: "Home & office",
                  },
                  {
                    _id: "3",
                    name: "Vehicles",
                    image:
                      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
                    description: "Bikes & more",
                  },
                  {
                    _id: "4",
                    name: "Books",
                    image:
                      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80",
                    description: "Read & learn",
                  },
                  {
                    _id: "5",
                    name: "Fashion",
                    image:
                      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80",
                    description: "Style for less",
                  },
                  {
                    _id: "6",
                    name: "Home Appliances",
                    image:
                      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
                    description: "Everyday essentials",
                  },
                ] as any[])
            ).map((c: any) => (
              <Link
                key={c._id}
                href={`/browse?category=${c._id}`}
                className="group relative overflow-hidden rounded-2xl border border-[#e6e1d9] bg-[#efeae2] min-h-[210px]"
              >
                <img
                  src={
                    c.image ||
                    "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80"
                  }
                  alt={c.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16212a]/75 via-[#16212a]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-5">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {c.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    {c.description || "Explore listings"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-brand-800 py-16 sm:py-20 text-white">
        <div className="container-shell">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-200">
              Why choose Bechedaw.com
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              A marketplace built on trust
            </h2>
            <p className="mt-3 text-brand-100 leading-7">
              We fixed the messy parts of social-media buying and selling with
              verification, moderation, and secure payments.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl bg-white/10 border border-white/10 p-5 backdrop-blur-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-brand-100">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-brand-100/90">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20">
        <div className="container-shell">
          <SectionHeading
            align="center"
            eyebrow="Community voices"
            title="Trusted by buyers and sellers"
            subtitle="Real stories from people using Bechedaw.com to buy and sell pre-owned goods."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-6">
                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-7 text-[#4f5f6a]">
                  “{t.quote}”
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-[#efece7] pt-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-[#6a7a84]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16 sm:pb-20">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-3xl bg-[#1f2f2a] px-8 py-12 sm:px-12 sm:py-14 text-white">
            <div
              className="absolute right-0 top-0 h-full w-1/2 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, #8fd7b8 0, transparent 35%), radial-gradient(circle at 80% 50%, #58bc95 0, transparent 30%)",
              }}
            />
            <div className="relative max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-200">
                Ready to declutter?
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
                Turn your pre-owned goods into value.
              </h2>
              <p className="mt-3 text-[#c9d7d1] leading-7">
                Join Bechedaw.com today. List items you no longer need, reach
                real buyers in your area, and sell with confidence.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/register?intent=sell"
                  className="btn-primary bg-brand-500 hover:bg-brand-400 text-[#132a22]"
                >
                  Start Selling
                </Link>
                <Link
                  href="/browse"
                  className="btn border border-white/25 text-white hover:bg-white/10"
                >
                  Browse Listings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
