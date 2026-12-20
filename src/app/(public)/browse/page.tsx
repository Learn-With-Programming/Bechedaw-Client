import { Suspense } from "react";
import BrowseClient from "./BrowseClient";

export default function BrowsePage() {
  return <Suspense fallback={<div className="container-shell py-16 text-sm text-[#6a7a84]">Loading listings...</div>}><BrowseClient /></Suspense>;
}
