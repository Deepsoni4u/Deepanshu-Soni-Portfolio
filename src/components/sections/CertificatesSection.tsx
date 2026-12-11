
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  Download,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/Reveal";

type Certificate = {
  id: string;
  title: string;
  payload: {
    description?: string;
    issuer?: string;
    date?: string;
    credential_id?: string;
    file_url?: string;
    certificate_url?: string;
    image?: string;
  } | null;
};

export default function CertificatesSection() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadCertificates() {
      try {
        const res = await fetch(
          "/api/portfolio/certificates",
          { cache: "no-store" }
        );

        if (!res.ok) return;

        const result = await res.json();

        if (mounted && Array.isArray(result.data)) {
          setCertificates(result.data);
        }
      } catch (error) {
        console.error("Certificate loading error:", error);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadCertificates();

    return () => {
      mounted = false;
    };
  }, []);

  if (!loading && certificates.length === 0) {
    return null;
  }

  return (
    <section
      id="certificates"
      className="relative overflow-hidden py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="Achievements & Recognition"
          title="My Professional"
          highlight="Certificates"
          subtitle="Professional certifications, achievements and skills recognition."
        />

        {loading ? (
          <p className="text-center text-sm text-slate-400">
            Loading certificates...
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => {
              const p = certificate.payload ?? {};

              const fileUrl =
                p.file_url ||
                p.certificate_url ||
                p.image ||
                "";

              const isPdf = fileUrl
                .toLowerCase()
                .includes(".pdf");

              return (
                <motion.article
                  key={certificate.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.08,
                  }}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0d111c] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
                >
                  <div className="relative flex h-52 items-center justify-center overflow-hidden border-b border-white/10 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10">
                    {fileUrl && !isPdf ? (
                      <img
                        src={fileUrl}
                        alt={certificate.title}
                        className="h-full w-full object-contain p-3"
                      />
                    ) : (
                      <div className="text-center">
                        <Award className="mx-auto h-16 w-16 text-cyan-300" />
                        <p className="mt-3 text-xs text-slate-400">
                          {isPdf
                            ? "PDF Certificate"
                            : "Certificate"}
                        </p>
                      </div>
                    )}

                    <div className="absolute right-3 top-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 p-2">
                      <ShieldCheck className="h-4 w-4 text-emerald-300" />
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white">
                      {certificate.title}
                    </h3>

                    {p.issuer && (
                      <p className="mt-2 text-sm text-cyan-300">
                        Issued by {p.issuer}
                      </p>
                    )}

                    {p.description && (
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {p.description}
                      </p>
                    )}

                    {p.date && (
                      <p className="mt-3 text-xs text-slate-500">
                        Date: {p.date}
                      </p>
                    )}

                    {p.credential_id && (
                      <p className="mt-2 break-all text-xs text-slate-500">
                        Credential ID: {p.credential_id}
                      </p>
                    )}

                    {fileUrl && (
                      <div className="mt-5 flex gap-3">
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-2.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
                        >
                          <ExternalLink className="h-4 w-4" />
                          View
                        </a>

                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2.5 text-xs font-bold text-slate-950"
                        >
                          <Download className="h-4 w-4" />
                          Download
                        </a>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
