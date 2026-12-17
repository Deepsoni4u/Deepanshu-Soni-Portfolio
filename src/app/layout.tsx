import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  preload: false,
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Deepanshu Soni | WordPress & Full-Stack Web Developer — Meerut, India",
  description:
    "Portfolio of Deepanshu Soni, WordPress & Full-Stack Web Developer with 3+ years of experience crafting fast, modern, SEO-optimized, and high-converting websites, WooCommerce stores, and custom web apps.",
  keywords: [
    "Deepanshu Soni",
    "WordPress Developer India",
    "WooCommerce Developer",
    "Elementor Expert",
    "Full-Stack Web Developer Meerut",
    "Freelance Web Developer",
    "Next.js Developer",
  ],
  authors: [{ name: "Deepanshu Soni", url: "https://deepanshusoni.in" }],
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "256x256" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/icon.png", type: "image/png" }],
  },
  openGraph: {
    title: "Deepanshu Soni | WordPress & Full-Stack Web Developer",
    description:
      "Crafting fast, modern & high-converting WordPress, WooCommerce, and custom web experiences. Available for freelance.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deepanshu Soni | WordPress & Web Developer",
    description:
      "3+ years building high-converting business websites, WooCommerce stores, and custom CMS solutions.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Deepanshu Soni",
  jobTitle: "WordPress & Full-Stack Web Developer",
  email: "mailto:info@deepanshusoni.in",
  telephone: "+91-9368061349",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Meerut",
    addressCountry: "IN",
  },
  knowsAbout: [
    "WordPress Development",
    "WooCommerce",
    "Elementor",
    "Next.js",
    "UI/UX Design",
    "Technical SEO",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#06070b] text-[#f4f6fb]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
