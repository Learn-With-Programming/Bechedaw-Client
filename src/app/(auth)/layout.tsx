import { Suspense } from "react";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div className='min-h-screen flex items-center justify-center bg-[#f7f5f1]'>Loading...</div>}>{children}</Suspense>;
}
