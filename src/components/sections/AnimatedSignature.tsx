"use client";

import React from "react";

type AnimatedSignatureProps = {
  className?: string;
};

export default function AnimatedSignature({ className = "" }: AnimatedSignatureProps) {
  return (
    <div className={`ds-signature-wrap ${className}`} role="img" aria-label="Deepanshu Soni animated handwritten signature">
      <svg className="ds-signature" viewBox="0 0 620 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="dsSignatureGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="52%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
          <filter id="dsSignatureGlow" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <text className="ds-signature-text ds-signature-outline" x="18" y="94" textLength="575" lengthAdjust="spacingAndGlyphs">Deepanshu Soni</text>
        <text className="ds-signature-text ds-signature-fill" x="18" y="94" textLength="575" lengthAdjust="spacingAndGlyphs">Deepanshu Soni</text>
        <path className="ds-signature-swash" d="M30 119 C155 137 302 132 430 116 C493 108 544 100 594 111" />
        <path className="ds-signature-dot" d="M602 108 C606 105 610 105 612 108" />
      </svg>
      <style jsx>{`
        .ds-signature-wrap { display:inline-block; width:min(100%,440px); max-width:100%; line-height:0; vertical-align:middle; overflow:visible; }
        .ds-signature { display:block; width:100%; height:auto; overflow:visible; }
        .ds-signature-text { font-family:"Brush Script MT","Segoe Script","URW Chancery L","Apple Chancery",cursive; font-size:82px; font-style:italic; font-weight:600; letter-spacing:-3px; paint-order:stroke fill; }
        .ds-signature-outline { fill:transparent; stroke:url(#dsSignatureGradient); stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:1500; stroke-dashoffset:1500; animation:ds-signature-draw 3.2s ease-in-out .25s forwards; filter:url(#dsSignatureGlow); }
        .ds-signature-fill { fill:url(#dsSignatureGradient); opacity:0; animation:ds-signature-reveal .8s ease 2.7s forwards; }
        .ds-signature-swash,.ds-signature-dot { fill:none; stroke:url(#dsSignatureGradient); stroke-width:2.4; stroke-linecap:round; stroke-dasharray:260; stroke-dashoffset:260; animation:ds-signature-draw 1.1s ease-out 2.6s forwards; filter:url(#dsSignatureGlow); }
        .ds-signature-dot { stroke-dasharray:20; stroke-dashoffset:20; animation-delay:3.1s; }
        @keyframes ds-signature-draw { to { stroke-dashoffset:0; } }
        @keyframes ds-signature-reveal { to { opacity:.96; } }
        @media (prefers-reduced-motion:reduce) {
          .ds-signature-outline,.ds-signature-fill,.ds-signature-swash,.ds-signature-dot { animation:none; stroke-dashoffset:0; opacity:1; }
        }
      `}</style>
    </div>
  );
}
