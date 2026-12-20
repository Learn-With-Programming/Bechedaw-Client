import { PageHeader, SectionHeading } from "@/components/ui/primitives";
import { ShieldCheck, Users, HeartHandshake, Leaf } from "lucide-react";

export default function AboutPage() {
  return (
    <div>
      <PageHeader title="About Bechedaw.com" subtitle="We're building a safer, more trusted way for communities to buy and sell pre-owned goods." />
      <div className="container-shell py-14 space-y-16">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <SectionHeading eyebrow="Our story" title="A marketplace that feels local and trustworthy" />
            <p className="mt-5 text-[#5f6f7a] leading-8">Bechedaw.com was created to solve the everyday problems of buying and selling used goods through unverified social media groups. We bring structure, trust, and convenience to community commerce.</p>
            <p className="mt-4 text-[#5f6f7a] leading-8">From seller verification and listing moderation to secure payments and real reviews, every part of Bechedaw is designed to protect both buyers and sellers while making second-hand shopping simple.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80" alt="Community working together" className="rounded-3xl border border-[#e6e1d9] object-cover aspect-[4/3] w-full" />
        </div>

        <div>
          <SectionHeading align="center" eyebrow="What we stand for" title="Built for people, not just listings" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Trust first", desc: "Verified sellers, moderated listings, and transparent order tracking." },
              { icon: Users, title: "Community", desc: "A local marketplace where real people buy and sell with confidence." },
              { icon: HeartHandshake, title: "Fair value", desc: "Quality pre-owned goods at prices that make sense for everyone." },
              { icon: Leaf, title: "Sustainability", desc: "Giving products a second life reduces waste and supports smarter consumption." },
            ].map((v) => (
              <div key={v.title} className="card p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><v.icon className="h-5 w-5" /></div>
                <h3 className="mt-4 font-display text-xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#5f6f7a]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
