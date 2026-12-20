"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Min 6 characters").regex(/[A-Z]/, "Need an uppercase letter").regex(/[a-z]/, "Need a lowercase letter"),
  profileImage: z.string().url("Enter a valid URL").optional().or(z.literal("")),
  phone: z.string().optional(),
  address: z.string().optional(),
  roleIntent: z.enum(["buy", "sell", "admin"]),
  businessName: z.string().optional(),
  businessDescription: z.string().optional(),
  adminSecret: z.string().optional(),
}).superRefine((d, ctx) => {
  if (d.roleIntent === "sell" && (!d.businessName || d.businessName.length < 2)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Business name is required for sellers", path: ["businessName"] });
  }
  if (d.roleIntent === "admin" && (!d.adminSecret || d.adminSecret.length < 1)) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Admin registration secret is required", path: ["adminSecret"] });
  }
});

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const router = useRouter();
  const search = useSearchParams();
  const intentParam = search.get("intent");
  const defaultIntent = intentParam === "sell" ? "sell" : intentParam === "admin" ? "admin" : "buy";
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { roleIntent: defaultIntent, profileImage: "", phone: "", address: "", businessName: "", businessDescription: "", adminSecret: "" },
  });
  const intent = watch("roleIntent");

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const user = await registerUser(data);
      const successMsg =
        data.roleIntent === "sell"
          ? "Account created! Your seller application is pending admin approval."
          : data.roleIntent === "admin"
            ? "Admin account created successfully."
            : "Account created successfully!";
      toast.success(successMsg);
      router.push(user.role === "admin" ? "/dashboard/admin" : user.role === "seller" ? "/dashboard/seller" : "/dashboard/user");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#f7f5f1] flex flex-col">
      <div className="container-shell py-6">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-white font-display font-bold text-lg">B</div>
          <span className="font-display text-xl font-bold text-ink">Bechedaw<span className="text-brand-700">.com</span></span>
        </Link>
      </div>
      <div className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-2xl">
          <div className="card p-8">
            <p className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-700">Join the community</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-ink">Create your account</h1>
            <p className="mt-2 text-sm text-[#6a7a84]">Buy pre-owned goods or start selling to your community.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <div>
                <label className="label">I want to</label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${intent === "buy" ? "border-brand-600 bg-brand-50" : "border-[#d8d3ca] bg-white"}`}>
                    <input type="radio" value="buy" {...register("roleIntent")} className="accent-brand-700" />
                    <div><p className="font-semibold text-sm">Buy</p><p className="text-xs text-[#6a7a84]">Browse and purchase items</p></div>
                  </label>
                  <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${intent === "sell" ? "border-brand-600 bg-brand-50" : "border-[#d8d3ca] bg-white"}`}>
                    <input type="radio" value="sell" {...register("roleIntent")} className="accent-brand-700" />
                    <div><p className="font-semibold text-sm">Sell</p><p className="text-xs text-[#6a7a84]">List and sell your goods</p></div>
                  </label>
                  <label className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${intent === "admin" ? "border-amber-600 bg-amber-50" : "border-[#d8d3ca] bg-white"}`}>
                    <input type="radio" value="admin" {...register("roleIntent")} className="accent-amber-700" />
                    <div><p className="font-semibold text-sm">Admin</p><p className="text-xs text-[#6a7a84]">Manage the platform (restricted)</p></div>
                  </label>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Full name</label>
                  <input {...register("name")} className="input" placeholder="Your name" />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="label">Email</label>
                  <input {...register("email")} type="email" className="input" placeholder="you@example.com" />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Password</label>
                  <input {...register("password")} type="password" className="input" placeholder="Min 6 chars, upper & lower" />
                  {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
                </div>
                <div>
                  <label className="label">Phone</label>
                  <input {...register("phone")} className="input" placeholder="+880..." />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label">Profile image URL</label>
                  <input {...register("profileImage")} className="input" placeholder="https://..." />
                  {errors.profileImage && <p className="mt-1 text-xs text-red-600">{errors.profileImage.message}</p>}
                </div>
                <div>
                  <label className="label">Address</label>
                  <input {...register("address")} className="input" placeholder="City, area" />
                </div>
              </div>

              {intent === "sell" && (
                <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-4 space-y-4">
                  <p className="text-sm font-semibold text-brand-900">Seller information</p>
                  <p className="text-xs text-[#5f6f7a] -mt-2">Seller accounts require admin approval before you can create listings.</p>
                  <div>
                    <label className="label">Business / seller name</label>
                    <input {...register("businessName")} className="input" placeholder="Your shop or seller name" />
                    {errors.businessName && <p className="mt-1 text-xs text-red-600">{errors.businessName.message}</p>}
                  </div>
                  <div>
                    <label className="label">Business description</label>
                    <textarea {...register("businessDescription")} className="input min-h-[90px]" placeholder="What do you sell?" />
                  </div>
                </div>
              )}

              {intent === "admin" && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 space-y-3">
                  <p className="text-sm font-semibold text-amber-900">Admin registration (restricted)</p>
                  <p className="text-xs text-[#6a5a3a]">Only the designated administrator can create an admin account. Enter the admin registration secret configured on the server.</p>
                  <div>
                    <label className="label">Admin registration secret</label>
                    <input {...register("adminSecret")} type="password" className="input" placeholder="Enter admin secret" />
                    {errors.adminSecret && <p className="mt-1 text-xs text-red-600">{errors.adminSecret.message}</p>}
                  </div>
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full py-3">{loading ? "Creating account..." : "Create account"}</button>
            </form>

            <p className="mt-6 text-center text-sm text-[#6a7a84]">
              Already have an account? <Link href="/login" className="font-semibold text-brand-700 hover:underline">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
