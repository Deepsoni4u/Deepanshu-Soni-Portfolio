import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Disclaimer | Deepanshu Soni",
  description: "General service and portfolio disclaimer for Deepanshu Soni.",
};

export default function DisclaimerPage() {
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
          Disclaimer
        </h1>
        <p className="mt-2 text-sm text-slate-400">Last updated: 2026</p>

        <div className="glass-panel mt-8 space-y-6 rounded-3xl p-6 text-sm leading-relaxed text-slate-300 sm:p-8">
          <section>
            <h2 className="text-lg font-semibold text-white">1. Portfolio &amp; Metrics</h2>
            <p className="mt-2">
              Performance metrics, speed benchmarks, and conversion figures highlighted
              across showcase case studies represent specific project environments and
              hosting configurations. Individual results depend on hosting quality,
              content, and marketing execution.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-white">2. Third-Party Services</h2>
            <p className="mt-2">
              All product names, logos, and trademarks (including WordPress,
              WooCommerce, Elementor, Shopify, and Visual Studio Code) are the property
              of their respective owners and are used purely to describe technical
              expertise.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
