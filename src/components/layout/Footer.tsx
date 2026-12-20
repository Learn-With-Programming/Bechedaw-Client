"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#16212a] text-white">
      <div className="container-shell py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center">
              <BrandLogo inverse />
            </div>
            <p className="mt-4 text-sm leading-6 text-[#b7c4cd] max-w-xs">
              A trusted community marketplace for pre-owned goods. Buy smart,
              sell easily, and give great products a second life.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-brand-600 transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-brand-600 transition-colors"
              >
                <XIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-brand-600 transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-brand-600 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#c2cdd5]">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/browse" className="hover:text-white">
                  Browse Listings
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-white">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/become-seller" className="hover:text-white">
                  Become a Seller
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold">Support</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#c2cdd5]">
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/browse" className="hover:text-white">
                  How It Works
                </Link>
              </li>
            </ul>
            <div className="mt-5 space-y-2 text-sm text-[#c2cdd5]">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-300" /> Dhaka, Bangladesh
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-300" /> +880 1700-000000
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-300" /> support@bechedaw.com
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold">Newsletter</h4>
            <p className="mt-4 text-sm text-[#b7c4cd]">
              Get updates on new listings, deals, and community tips. (UI only)
            </p>
            <form
              className="mt-4 space-y-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-lg border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-[#9aa8b2] outline-none focus:border-brand-400"
              />
              <button type="button" className="btn-primary w-full">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-3 py-5 text-sm text-[#9aa8b2] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Bechedaw All rights reserved.</p>
          <p>Built for trusted community buying & selling.</p>
        </div>
      </div>
    </footer>
  );
}
