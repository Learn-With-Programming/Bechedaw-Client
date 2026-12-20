"use client";
import { PageHeader } from "@/components/ui/primitives";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

export default function ContactPage() {
  return (
    <div>
      <PageHeader title="Contact Us" subtitle="Have a question, feedback, or need help? We'd love to hear from you." />
      <div className="container-shell py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
          <div className="card p-8">
            <h2 className="font-display text-2xl font-semibold">Send a message</h2>
            <p className="mt-2 text-sm text-[#6a7a84]">This is a demo contact form for the marketplace UI.</p>
            <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); toast.success("Message sent (demo). We'll get back to you soon."); (e.target as HTMLFormElement).reset(); }}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label">Name</label><input className="input" required placeholder="Your name" /></div>
                <div><label className="label">Email</label><input type="email" className="input" required placeholder="you@example.com" /></div>
              </div>
              <div><label className="label">Subject</label><input className="input" required placeholder="How can we help?" /></div>
              <div><label className="label">Message</label><textarea className="input min-h-[140px]" required placeholder="Write your message..." /></div>
              <button className="btn-primary">Send message</button>
            </form>
          </div>
          <div className="space-y-5">
            <div className="card p-6">
              <h3 className="font-display text-xl font-semibold">Contact information</h3>
              <div className="mt-5 space-y-4 text-sm text-[#55656f]">
                <p className="flex items-start gap-3"><MapPin className="h-5 w-5 text-brand-700 mt-0.5" />Dhaka, Bangladesh</p>
                <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-brand-700" />+880 1700-000000</p>
                <p className="flex items-center gap-3"><Mail className="h-5 w-5 text-brand-700" />support@bechedaw.com</p>
              </div>
            </div>
            <div className="rounded-2xl bg-brand-800 p-6 text-white">
              <h3 className="font-display text-xl font-semibold">Need to sell something?</h3>
              <p className="mt-2 text-sm text-brand-100 leading-7">Create a seller account, get approved, and start listing your pre-owned goods to real buyers.</p>
              <a href="/register?intent=sell" className="btn mt-4 bg-white text-brand-800 hover:bg-brand-50">Become a Seller</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
