import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Deepanshu Soni",
  description: "Privacy Policy for Deepanshu Soni Web Development Portfolio.",
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-400">Last updated: 2026</p>

        <div className="glass-panel mt-8 space-y-6 rounded-3xl p-6 text-sm leading-relaxed text-slate-300 sm:p-8">
          <section>
            <h2 className="text-lg font-semibold text-white">1. Information Collected</h2>
            <p className="mt-2">
              When you submit the contact form on this website, we collect the name,
              email address, optional phone/WhatsApp number, selected package, and
              project details you voluntarily provide solely to respond to your inquiry.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-white">2. How Information Is Used</h2>
            <p className="mt-2">
              Your contact information is used exclusively to communicate project quotes,
              timelines, and technical recommendations. We never sell, rent, or share
              your personal details with third-party marketers.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-white">3. Data Security &amp; Contact</h2>
            <p className="mt-2">
              For any data deletion or privacy requests, please write to{" "}
              <a
                href="mailto:info@deepanshusoni.in"
                className="text-cyan-300 hover:underline"
              >
                info@deepanshusoni.in
              </a>{" "}
              or call +91-9368061349.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
