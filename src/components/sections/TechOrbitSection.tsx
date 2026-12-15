
"use client";

import React from "react";
import {
  Code2,
  Database,
  Server,
  ShoppingCart,
  Cloud,
  BriefcaseBusiness,
  ArrowUpRight,
  Layers,
  Globe,
  Terminal,
  Cpu,
} from "lucide-react";

const technologies = [
  {
    id: "frontend",
    number: "01",
    title: "FRONTEND",
    subtitle: "User Interface & Experience",
    description: "Building responsive, interactive and modern interfaces.",
    tech: ["React", "Next.js", "HTML", "CSS", "Tailwind"],
    icon: Code2,
    position: "node-frontend",
  },
  {
    id: "backend",
    number: "02",
    title: "BACKEND",
    subtitle: "Logic & Application Layer",
    description: "Creating application logic, APIs and secure workflows.",
    tech: ["PHP", "Node.js", "REST APIs"],
    icon: Server,
    position: "node-backend",
  },
  {
    id: "database",
    number: "03",
    title: "DATABASE",
    subtitle: "Data & Storage",
    description: "Managing structured data, authentication and storage.",
    tech: ["Supabase", "MySQL"],
    icon: Database,
    position: "node-database",
  },
  {
    id: "commerce",
    number: "04",
    title: "CMS & COMMERCE",
    subtitle: "Websites & Online Stores",
    description: "Building manageable websites and e-commerce platforms.",
    tech: ["WordPress", "WooCommerce", "Shopify", "Wix"],
    icon: ShoppingCart,
    position: "node-commerce",
  },
  {
    id: "deployment",
    number: "05",
    title: "DEPLOYMENT",
    subtitle: "Infrastructure & Launch",
    description: "Taking projects from development to production.",
    tech: ["Git", "GitHub", "Vercel", "Hosting"],
    icon: Cloud,
    position: "node-deployment",
  },
  {
    id: "experience",
    number: "06",
    title: "EXPERIENCE",
    subtitle: "Professional Development",
    description: "3+ years of hands-on website development experience.",
    tech: ["Web Development", "CMS", "E-commerce"],
    icon: BriefcaseBusiness,
    position: "node-experience",
  },
];

function TechnologyNode({
  item,
}: {
  item: (typeof technologies)[number];
}) {
  const Icon = item.icon;

  return (
    <article className={`tech-node ${item.position}`}>
      <div className="node-connector-dot" />

      <div className="node-visual">
        <div className="node-visual-glow" />
        <div className="node-icon">
          <Icon size={29} strokeWidth={1.5} />
