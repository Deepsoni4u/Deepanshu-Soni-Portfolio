"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
export default function PageViewTracker() {
  const pathname = usePathname();
  useEffect(() => { fetch("/api/analytics", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path: pathname, referrer: document.referrer }) }).catch(() => {}); }, [pathname]);
  return null;
}
