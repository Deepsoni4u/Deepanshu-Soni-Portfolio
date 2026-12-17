export interface NavItem {
  label: string;
  href: string;
}

export interface ToolItem {
  id: string;
  name: string;
  subtitle: string;
  accent: string;
  glow: string;
  description: string;
}

export type ProjectCategory =
  | "Business Website"
  | "WooCommerce Store"
  | "Corporate Website"
  | "Landing Page"
  | "WordPress Plugin";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  image: string;
  summary: string;
  challenge: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  accentFrom: string;
  accentTo: string;
  livePreviewTag: string;
  features: string[];
  downloadUrl?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  highlights: string[];
  iconName: "wordpress" | "woocommerce" | "elementor" | "code" | "shield";
}

export interface WhyItem {
  title: string;
  description: string;
  metric: string;
  iconName: "layers" | "zap" | "smartphone" | "lifeBuoy";
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ReviewItem {
  name: string;
  role: string;
  rating: number;
  projectType: string;
  quote: string;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Certificates", href: "#certificates" },
  { label: "Services", href: "#services" },
  { label: "Find Your Solution", href: "#project-finder" },
  { label: "Plans", href: "#plans" },
  { label: "Contact", href: "#contact" },
];

export const HERO_MARQUEE_TAGS: string[] = [
  "UI/UX Design",
  "Web Design",
  "Branding",
  "Frontend Interface",
  "WordPress Architecture",
  "WooCommerce Conversion",
  "Core Web Vitals",
  "Technical SEO",
];

export const TOOLS: ToolItem[] = [
  {
    id: "wordpress",
    name: "WordPress",
    subtitle: "Custom CMS & Themes",
    accent: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.25)",
    description:
      "Expert in developing custom WordPress websites that are fast, responsive, SEO-friendly, and easy to manage.",
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    subtitle: "eCommerce Engine",
    accent: "#A855F7",
    glow: "rgba(168, 85, 247, 0.25)",
    description:
      "Build secure and scalable WooCommerce stores with optimized checkout, payment integration, and high performance.",
  },
  {
    id: "vscode",
    name: "Visual Studio Code",
    subtitle: "Full-Stack IDE",
    accent: "#3B82F6",
    glow: "rgba(59, 130, 246, 0.25)",
    description:
      "Develop clean, well-structured, and maintainable code in PHP, TypeScript, Next.js, and CSS for efficient web engineering.",
  },
  {
    id: "shopify",
    name: "Shopify",
    subtitle: "D2C Storefronts",
    accent: "#34D399",
    glow: "rgba(52, 211, 153, 0.25)",
    description:
      "Create modern Shopify eCommerce stores with responsive design, seamless user experience, and conversion-focused layouts.",
  },
  {
    id: "elementor",
    name: "Elementor",
    subtitle: "Visual Pro Builder",
    accent: "#F43F5E",
    glow: "rgba(244, 63, 94, 0.25)",
    description:
      "Design pixel-perfect WordPress websites with Elementor & Elementor Pro, delivering responsive layouts and easy editing.",
  },
];

export const PROJECT_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Business Website",
  "WooCommerce Store",
  "Corporate Website",
  "Landing Page",
  "WordPress Plugin",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "bizcore-business-website",
    title: "BizCore — Business Solutions Portal",
    category: "Business Website",
    year: "2026",
    client: "BizCore Consulting",
    image: "/images/projects/business-website.webp",
    summary:
      "Modern business website built with WordPress and Elementor Pro to showcase services, capture qualified leads, and establish strong brand trust.",
    challenge:
      "Needed a fast, mobile-first web presence to replace a rigid legacy site and convert search visitors into consultation calls.",
    outcome:
      "Delivered a structured Elementor Pro architecture with clean SEO markup, lead-capture forms, and effortless content editing.",
    metrics: [
      { label: "Page Speed", value: "96/100" },
      { label: "Lead Growth", value: "3.1x" },
      { label: "Turnaround", value: "7 Days" },
    ],
    stack: ["WordPress", "Elementor Pro", "RankMath SEO", "WhatsApp CTA"],
    accentFrom: "#10b981",
    accentTo: "#22d3ee",
    livePreviewTag: "WordPress · Business Website",
    features: [
      "Service-focused conversion hierarchy with clear CTAs",
      "Fast-loading responsive layouts across mobile and desktop",
      "Technical on-page SEO & local schema configuration",
      "Easy backend management for blogs and service updates",
    ],
  },
  {
    id: "shopmax-woocommerce-store",
    title: "ShopMax — WooCommerce Storefront",
    category: "WooCommerce Store",
    year: "2026",
    client: "ShopMax Retail",
    image: "/images/projects/woocommerce-store.webp",
    summary:
      "Full-featured WooCommerce storefront engineered for rapid product discovery, smooth mobile checkout, and integrated payment gateways.",
    challenge:
      "High cart abandonment and slow catalog filtering were limiting mobile sales and repeat customer orders.",
    outcome:
      "Built a clean, speed-tuned WooCommerce catalog with streamlined checkout, UPI/card gateway integration, and conversion-led product pages.",
    metrics: [
      { label: "Page Load", value: "1.2s" },
      { label: "Checkout Lift", value: "+42%" },
      { label: "Lighthouse", value: "97/100" },
    ],
    stack: ["WordPress", "WooCommerce", "Razorpay / UPI", "WP Rocket"],
    accentFrom: "#22d3ee",
    accentTo: "#6366f1",
    livePreviewTag: "WooCommerce · eCommerce Store",
    features: [
      "Category & attribute filtering with fast product browsing",
      "Secure payment gateway integration (UPI, Cards & NetBanking)",
      "Mobile-optimized cart drawer and frictionless checkout",
      "Automated order notifications & inventory management",
    ],
  },
  {
    id: "corporate-innovation-portal",
    title: "Future of Corporate Innovation",
    category: "Corporate Website",
    year: "2026",
    client: "Enterprise Solutions Group",
    image: "/images/projects/corporate-website.webp",
    summary:
      "Authoritative multi-page corporate website featuring executive leadership profiles, solution hubs, and enterprise inquiry workflows.",
    challenge:
      "Required an enterprise-grade design system that projects credibility while empowering non-technical staff to publish updates safely.",
    outcome:
      "Engineered a modular WordPress CMS with custom post types, hardened login security, and WCAG-friendly typography.",
    metrics: [
      { label: "Organic Leads", value: "+115%" },
      { label: "Core Vitals", value: "99/100" },
      { label: "Uptime", value: "99.9%" },
    ],
    stack: ["WordPress", "ACF Pro", "Custom CSS", "Cloudflare SSL"],
    accentFrom: "#6366f1",
    accentTo: "#a855f7",
    livePreviewTag: "Corporate · Enterprise CMS",
    features: [
      "Modular corporate landing sections and case study archives",
      "Hardened WordPress security, SSL & automated backups",
      "Cross-browser compatibility and accessibility polish",
      "Google Analytics & Search Console tracking integration",
    ],
  },
  {
    id: "conversion-landing-page",
    title: "Conversion-Focused Agency Landing Page",
    category: "Landing Page",
    year: "2026",
    client: "Growth Digital",
    image: "/images/projects/landing-page.webp",
    summary:
      "High-velocity landing page crafted for paid campaigns and brand launches with crisp visual hierarchy and instant lead capture.",
    challenge:
      "Needed a memorable above-the-fold pitch and fast sub-second render to maximize ad-spend return.",
    outcome:
      "Built a lightweight, responsive landing funnel featuring social proof, scannable value pillars, and zero layout shift.",
    metrics: [
      { label: "Demo CVR", value: "14.8%" },
      { label: "First Paint", value: "0.8s" },
      { label: "CLS Score", value: "0.00" },
    ],
    stack: ["Elementor Pro", "HTML / CSS", "Framer Motion", "SEO Ready"],
    accentFrom: "#f43f5e",
    accentTo: "#8b5cf6",
    livePreviewTag: "Landing Page · High Conversion",
    features: [
      "Above-the-fold value proposition and trust indicators",
      "Interactive pricing and inquiry capture sections",
      "Optimized asset delivery for mobile ad traffic",
      "Clean analytics event tracking on CTA clicks",
    ],
  },
  {
    id: "daily-visitor-counter-plugin",
    title: "Daily Visitor Counter (WordPress Plugin)",
    category: "WordPress Plugin",
    year: "2026",
    client: "Open Release · WordPress Plugin",
    image: "/images/projects/visitor-counter.webp",
    summary:
      "Lightweight WordPress visitor analytics plugin built to track, understand, and showcase website traffic directly inside your WP dashboard.",
    challenge:
      "Site owners often install heavy external scripts just to check Today, Yesterday, Monthly, and All-Time visitor counts.",
    outcome:
      "Built a privacy-friendly custom PHP/JS WordPress plugin with 7/30/90/365-day traffic charts and a [daily_visitors] shortcode.",
    metrics: [
      { label: "Shortcode", value: "[daily_visitors]" },
      { label: "Ranges", value: "7–365d" },
      { label: "Footprint", value: "Ultra-Lean" },
    ],
    stack: ["WordPress", "PHP", "JavaScript", "CSS", "Shortcode"],
    accentFrom: "#38bdf8",
    accentTo: "#3b82f6",
    livePreviewTag: "Custom WordPress Plugin · ZIP Download",
    features: [
      "Visitor Analytics: Today, Yesterday, This Month & All-Time",
      "Traffic Overview across 7 / 30 / 90 / 365-day reporting ranges",
      "Privacy-friendly, lightweight & modern WordPress Admin UI",
      "Shortcode ready ([daily_visitors]) + frontend counter widget",
    ],
    downloadUrl:
      "https://www.deepanshusoni.in/wp-content/uploads/2026/08/daily-visitor-counter-2.zip",
  },
  {
    id: "ds-upi-payment-verifier-plugin",
    title: "DS UPI Payment Verifier (WordPress Plugin)",
    category: "WordPress Plugin",
    year: "2026",
    client: "Open Release · WordPress Plugin",
    image: "/images/projects/upi-verifier.webp",
    summary:
      "Modern WordPress UPI payment verification plugin enabling businesses to collect GPay/PhonePe UPI payments and verify UTRs from an admin dashboard.",
    challenge:
      "Indian small businesses accepting direct UPI payments struggled to track screenshots, UTR numbers, and approval statuses manually.",
    outcome:
      "Developed a sleek frontend GPay/PhonePe payment flow paired with an admin verification dashboard supporting search, filters, and CSV export.",
    metrics: [
      { label: "Payments", value: "GPay / UPI" },
      { label: "Admin UI", value: "UTR Verify" },
      { label: "Export", value: "CSV Ready" },
    ],
    stack: ["WordPress", "PHP", "JavaScript", "CSS", "UPI"],
    accentFrom: "#a855f7",
    accentTo: "#22d3ee",
    livePreviewTag: "Custom WordPress Plugin · ZIP Download",
    features: [
      "Clean UPI payment flow for GPay, PhonePe & UPI apps",
      "UTR / Transaction ID validation & duplicate prevention",
      "Admin dashboard tracking Total, Pending, Approved & Rejected",
      "Instant search, status filtering & CSV reports export",
    ],
    downloadUrl:
      "https://www.deepanshusoni.in/wp-content/uploads/2026/08/ds-upi-payment-verifier.zip",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "WordPress Development",
    description:
      "Custom WordPress solutions built for speed, security, and business growth—featuring clean theme customization, modular layouts, and intuitive CMS management.",
    highlights: ["Custom Themes & Plugins", "Gutenberg & Modular Blocks", "Clean SEO Markup"],
    iconName: "wordpress",
  },
  {
    number: "02",
    title: "WooCommerce Development",
    description:
      "High-converting eCommerce stores designed to increase sales and customer engagement, complete with payment gateways, product management, and smooth checkouts.",
    highlights: ["Razorpay, UPI & Stripe", "Custom Checkout Flows", "Speed-Tuned Catalogs"],
    iconName: "woocommerce",
  },
  {
    number: "03",
    title: "Elementor Website Design",
    description:
      "Pixel-perfect Elementor & Elementor Pro websites with responsive layouts, crisp visual hierarchy, and effortless drag-and-drop content control.",
    highlights: ["Elementor Pro Craft", "Lean DOM Structure", "100% Responsive Grid"],
    iconName: "elementor",
  },
  {
    number: "04",
    title: "Custom Web Development",
    description:
      "Modern, fast, and responsive interfaces built with clean, scalable code across PHP/MySQL, Next.js, React, Shopify, and third-party API integrations.",
    highlights: ["PHP, MySQL & Next.js", "Custom WP Plugins & APIs", "Interactive 3D & Motion"],
    iconName: "code",
  },
  {
    number: "05",
    title: "Website Maintenance & Support",
    description:
      "Reliable website maintenance, SSL installation, domain & hosting migration, daily backups, security updates, and Core Web Vitals performance optimization.",
    highlights: ["SSL, Hosting & Migration", "Security & Backups", "Ongoing Priority Care"],
    iconName: "shield",
  },
];

export const WHY_WORK_PILLARS: WhyItem[] = [
  {
    title: "Custom WordPress Solutions",
    description:
      "Tailored websites built around your business goals—from custom layouts and Elementor Pro systems to bespoke WordPress plugins.",
    metric: "100% Tailored",
    iconName: "layers",
  },
  {
    title: "Fast & SEO Optimized",
    description:
      "Optimized for speed, Core Web Vitals, clean semantic HTML, and better Google search rankings from day one.",
    metric: "95+ Speed Score",
    iconName: "zap",
  },
  {
    title: "Responsive Design",
    description:
      "Deliver seamless, conversion-friendly user experiences across desktop, tablet, and mobile devices.",
    metric: "Mobile-First UI",
    iconName: "smartphone",
  },
  {
    title: "Long-Term Support",
    description:
      "Reliable updates, hosting & SSL assistance, website maintenance, and dedicated technical support after launch.",
    metric: "Up to 1 year free support",
    iconName: "lifeBuoy",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    price: "₹7,999",
    period: "/ project",
    tagline: "Perfect for startups and small businesses launching fast.",
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Contact form",
      "Basic SEO setup",
      "Social media integration",
      "1 year free support",
    ],
    ctaLabel: "Choose Starter",
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹14,999",
    period: "/ project",
    tagline: "Ideal for growing businesses and brands seeking leads & speed.",
    features: [
      "Up to 10 pages",
      "Elementor Pro design",
      "Speed optimization",
      "On-page SEO",
      "WhatsApp integration",
      "Blog setup",
      "1 year free support",
    ],
    ctaLabel: "Choose Premium",
  },
  {
    id: "professional",
    name: "Professional",
    price: "₹24,999",
    period: "/ project",
    tagline: "Everything you need for maximum eCommerce & brand growth.",
    popular: true,
    features: [
      "Unlimited pages",
      "WooCommerce store",
      "Premium UI/UX design",
      "Advanced SEO setup",
      "Payment gateway",
      "Security & backup",
      "1 year free support",
    ],
    ctaLabel: "Get Best Seller",
  },
];

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    name: "Emily Johnson",
    role: "CEO, E-Commerce Store",
    rating: 5,
    projectType: "Business & Store Platform",
    initials: "EJ",
    quote:
      "Professional, responsive, and highly skilled. Deepanshu transformed our outdated website into a modern business platform that exceeded our expectations.",
  },
  {
    name: "Sarah Williams",
    role: "Founder, Digital Growth Agency",
    rating: 5,
    projectType: "WordPress Development",
    initials: "SW",
    quote:
      "Deepanshu delivered exactly what we needed. The website is fast, modern, mobile-friendly, and professionally designed. Communication was excellent, and every detail was handled with care. I highly recommend him for any WordPress project.",
  },
  {
    name: "Michael Anderson",
    role: "Marketing Manager, Tech Solutions",
    rating: 5,
    projectType: "WooCommerce Store",
    initials: "MA",
    quote:
      "Excellent WordPress developer! Our WooCommerce store was completed on time with outstanding performance and a seamless user experience.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How long does it take to build a website?",
    answer:
      "Most business websites are completed within 5–10 business days, while WooCommerce stores and custom projects may take 2–4 weeks depending on the requirements.",
  },
  {
    question: "Do you build WooCommerce and eCommerce websites?",
    answer:
      "Yes, I develop secure and scalable WooCommerce stores with payment gateway integration (Razorpay, UPI, Stripe, PayPal), product management, and optimized checkout experiences.",
  },
  {
    question: "Will my website be mobile-friendly and SEO optimized?",
    answer:
      "Absolutely. Every website is fully responsive across mobile, tablet, and desktop, optimized for speed and Core Web Vitals, and built with SEO best practices to improve search visibility.",
  },
  {
    question: "Do you provide website maintenance and support?",
    answer:
      "Yes, I offer ongoing website maintenance, security updates, backups, performance optimization, and technical support after project delivery—plus 7 to 90 days of free support included in every package.",
  },
];

export const CONTACT_INFO = {
  email: "info@deepanshusoni.in",
  gmail: "deepanshusonigr8@gmail.com",
  phone: "+91-9368061349",
  phoneHref: "tel:+919368061349",
  location: "Meerut, India",
  country: "India",
  availability: "Available for Freelance",
  happyClients: "200+",
  socials: [
    { name: "LinkedIn", href: "https://in.linkedin.com/in/deepsoni4u" },
    { name: "Instagram", href: "https://www.instagram.com/deepsoni4u/" },
    { name: "Facebook", href: "https://www.facebook.com/artistdeepsoni/" },
    { name: "X", href: "https://x.com/deepsoni4u" },
  ],
};
