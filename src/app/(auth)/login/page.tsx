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
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});
type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const search = useSearchParams();
  const next = search.get("next");
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const user = await login(data.email, data.password);
      toast.success("Welcome back!");
      if (next) router.push(next);
      else router.push(user.role === "admin" ? "/dashboard/admin" : user.role === "seller" ? "/dashboard/seller" : "/dashboard/user");
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Login failed");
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
        <div className="w-full max-w-md">
          <div className="card p-8">
            <p className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-700">Welcome back</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-ink">Log in to your account</h1>
            <p className="mt-2 text-sm text-[#6a7a84]">Access your dashboard, orders, and listings.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <div>
                <label className="label">Email</label>
                <input {...register("email")} type="email" className="input" placeholder="you@example.com" />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
              </div>
              <div>
                <label className="label">Password</label>
                <input {...register("password")} type="password" className="input" placeholder="Enter your password" />
                {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-3">{loading ? "Logging in..." : "Login"}</button>
            </form>
            <p className="mt-6 text-center text-sm text-[#6a7a84]">
              Don't have an account? <Link href="/register" className="font-semibold text-brand-700 hover:underline">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
