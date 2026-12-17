import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | Deepanshu Soni",
  description: "Terms & Conditions for web design and development services by Deepanshu Soni.",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#06070b] text-slate-200">
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-32 pb-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-widest text-cyan-300 hover:underline"
        >
          ← Back to Portfolio
        </Link>
        <h1 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-bold text-white sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-slate-400">Last updated: 2026</p>

        <div className="glass-panel mt-8 space-y-6 rounded-3xl p-6 text-sm leading-relaxed text-slate-300 sm:p-8">
          <section>
            <h2 className="text-lg font-semibold text-white">1. Project Scope &amp; Timelines</h2>
            <p className="mt-2">
              Project timelines (typically 5–10 business days for business websites and
              2–4 weeks for WooCommerce or custom builds) begin once project scope,
              initial milestone payment, and required brand assets/content are received.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-white">2. Packages &amp; Support Windows</h2>
            <p className="mt-2">
              Complimentary post-launch support (7 days for Starter, 30 days for
              Premium, and 90 days for Professional) covers bug fixes, layout adjustments,
              and usage guidance on delivered features. New feature requests outside the
              agreed scope are quoted separately.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-white">3. Ownership &amp; Licensing</h2>
            <p className="mt-2">
              Upon full payment, clients receive full ownership of their bespoke
              website assets and database, subject to the respective open-source or
              commercial licenses of third-party plugins/themes used.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
