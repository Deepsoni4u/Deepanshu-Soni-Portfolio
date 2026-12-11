"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, ExternalLink, FileBadge2, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

type Certificate = {
  title: string;
  issuer: string;
  kind: string;
  href: string;
  description: string;
  accent: string;
};

const CERTIFICATES: Certificate[] = [
  {
    title: "Introduction to CIP",
    issuer: "OPSWAT Academy",
    kind: "Online certificate",
    href: "https://learn.opswatacademy.com/certificate/Qg5ABzNFKQ",
    description: "Certificate credential hosted by OPSWAT Academy.",
    accent: "#22d3ee",
  },
  {
    title: "Basics of UI/UX Strategy",
    issuer: "UniAthena",
    kind: "PDF certificate",
    href: "https://docs.uniathena.com/prod/user_262340274/certificate/262340274_1057_1793643041_certificate.pdf",
    description: "Learning credential in user interface and user experience strategy.",
    accent: "#a78bfa",
  },
  {
    title: "AI DevOps Analyst",
    issuer: "Skill India Digital Hub",
    kind: "PDF certificate",
    href: "https://skill-india-dev.s3.ap-south-1.amazonaws.com/certificate_generic/uploaded_elements/2026101000605867/certificate_6d136b29-9b3a-4b26-9d76-b05369cb648c.pdf?response-content-disposition=inline&response-content-type=application%2Fpdf&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Date=20261211T122319Z&X-Amz-SignedHeaders=host&X-Amz-Expires=2000&X-Amz-Credential=AKIA3OJCFBJTPLAN4OGU%2F20261211%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Signature=2efce7f51eb856f0dbd08e92d4761d2eda32a8e3bd952c13c8b6b01e9dc9f2f0",
    description: "Credential issued through Skill India Digital Hub.",
    accent: "#34d399",
  },
  {
    title: "Master ChatGPT",
    issuer: "UniAthena",
    kind: "PDF certificate",
    href: "https://docs.uniathena.com/prod/user_262340274/certificate/262340274_810_1791706099_certificate.pdf",
    description: "Learning credential focused on ChatGPT.",
    accent: "#a78bfa",
  },
  {
    title: "Google Analytics Certification",
    issuer: "Google Skillshop",
    kind: "Verified credential",
    href: "https://skillshop.credential.net/a3646328-fb6c-4c5e-81fa-1d17c0df8e48#acc.Za3KtT5M",
    description: "Google Skillshop credential and verification page.",
    accent: "#fbbf24",
  },
  {
    title: "Canva for Beginners",
    issuer: "Simplilearn SkillUp",
    kind: "Course certificate",
    href: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzMjY3IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvODI1ODQ0OF84NjEzNjIwMTc0NTY3NjkzODQ2Ny5wbmciLCJ1c2VybmFtZSI6IkRlZXBhbnNodSBTb25pIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F6060%2FCanva%2520For%2520Beginners%2Fcertificate%2Fdownload-skillup&$web_only=true&_branch_match_id=1659910827692000235&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVzy0wyDRNsswwCU6yrytKTUstKsrMS49PKsovL04tsvXJzMtOTfHMAwAbwcR0QQAAAA%3D%3D",
    description: "Course completion certificate from Simplilearn SkillUp.",
    accent: "#fb7185",
  },
  {
    title: "Introduction to WordPress",
    issuer: "Simplilearn SkillUp",
    kind: "Course certificate",
    href: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIzNDQyIiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvODI1NjcyMF84NjEzNjIwMTc0NTY1MjM0NTUzMi5wbmciLCJ1c2VybmFtZSI6IkRlZXBhbnNodSBTb25pIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F6350%2FIntroduction%2520to%2520WordPress%2Fcertificate%2Fdownload-skillup&$web_only=true&_branch_match_id=1659910827692000235&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVN%2FLwjijPicowCU6yrytKTUstKsrMS49PKsovL04tsvXJzMtOTfHMAwB%2Fyj5oQQAAAA%3D%3D",
    description: "Course completion certificate from Simplilearn SkillUp.",
    accent: "#fb7185",
  },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-72 max-w-4xl rounded-full bg-cyan-500/[0.045] blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning · Credentials · Growth"
          title="Certifications &"
          highlight="Achievements"
          subtitle="A selection of courses and credentials that reflect my commitment to continuous learning and modern digital skills."
        />

        <div className="mb-8 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400 sm:text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2"><ShieldCheck className="h-4 w-4 text-emerald-300" /> Credential links included</span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2"><Award className="h-4 w-4 text-cyan-300" /> {CERTIFICATES.length} certificates</span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((certificate, index) => (
            <motion.div
              key={`${certificate.issuer}-${certificate.title}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
              className="h-full"
            >
              <TiltCard glowColor={certificate.accent} className="flex h-full flex-col p-5 sm:p-6" maxTilt={7}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.045]" style={{ color: certificate.accent }}>
                    <FileBadge2 className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">Credential</span>
                </div>

                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em]" style={{ color: certificate.accent }}>{certificate.issuer}</p>
                <h3 className="mt-2 min-h-[3.5rem] font-[family-name:var(--font-jakarta)] text-lg font-bold leading-snug text-white">{certificate.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{certificate.description}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <span className="text-[11px] text-slate-500">{certificate.kind}</span>
                  <a
                    href={certificate.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300/50 hover:bg-cyan-400/[0.14] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                    aria-label={`View ${certificate.title} certificate from ${certificate.issuer}`}
                  >
                    <BadgeCheck className="h-3.5 w-3.5" /> View Certificate <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <p className="mt-7 text-center text-xs leading-relaxed text-slate-500">Certificate links open on their respective issuing platforms. Availability is controlled by the certificate provider.</p>
      </div>
    </section>
  );
}
