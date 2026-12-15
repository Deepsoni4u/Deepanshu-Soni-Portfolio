"use client";

import React from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  Globe2,
  Layers3,
  Mail,
  Server,
  ShoppingCart,
  Sparkles,
  Workflow,
} from "lucide-react";

const systems = [
  {
    number: "01",
    title: "Frontend experience",
    category: "INTERFACE LAYER",
    description: "Responsive, accessible interfaces that make every interaction feel effortless.",
    stack: ["React", "Next.js", "HTML", "CSS", "Tailwind"],
    icon: Code2,
    color: "mint",
  },
  {
    number: "02",
    title: "Backend engineering",
    category: "APPLICATION LAYER",
    description: "Reliable application logic, APIs and server-side workflows built to scale.",
    stack: ["PHP", "Node.js", "REST APIs"],
    icon: Server,
    color: "blue",
  },
  {
    number: "03",
    title: "Data & intelligence",
    category: "DATA LAYER",
    description: "Structured data, authentication and storage that keep products running smoothly.",
    stack: ["Supabase", "MySQL"],
    icon: Database,
    color: "violet",
  },
  {
    number: "04",
    title: "CMS & commerce",
    category: "CONTENT LAYER",
    description: "Manageable websites and online stores designed around real business needs.",
    stack: ["WordPress", "WooCommerce", "Shopify", "Wix"],
    icon: ShoppingCart,
    color: "amber",
  },
  {
    number: "05",
    title: "Deployment & delivery",
    category: "LAUNCH LAYER",
    description: "Taking projects from local development to a stable, live production environment.",
    stack: ["Git", "GitHub", "Vercel", "Hosting"],
    icon: Cloud,
    color: "cyan",
  },
  {
    number: "06",
    title: "Practical experience",
    category: "DELIVERY MINDSET",
    description: "3+ years of hands-on experience creating websites, CMS solutions and stores.",
    stack: ["Web Development", "CMS", "E-commerce"],
    icon: BriefcaseBusiness,
    color: "pink",
  },
] as const;

function HolographicGlobe() {
  return (
    <div className="holo-stage" aria-label="Animated holographic globe illustration">
      <div className="stage-stars" />
      <div className="stage-grid" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="globe-halo" />
      <svg className="hero-globe" viewBox="0 0 360 360" role="img" aria-label="Rotating holographic wireframe Earth">
        <defs>
          <radialGradient id="earthFill" cx="34%" cy="26%" r="78%">
            <stop offset="0%" stopColor="#c9ffff" stopOpacity=".38" />
            <stop offset="45%" stopColor="#36d9f5" stopOpacity=".13" />
            <stop offset="100%" stopColor="#1675c8" stopOpacity=".025" />
          </radialGradient>
          <linearGradient id="earthStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d7ffff" />
            <stop offset="50%" stopColor="#69eaff" />
            <stop offset="100%" stopColor="#728bff" />
          </linearGradient>
          <clipPath id="earthClip"><circle cx="180" cy="180" r="127" /></clipPath>
          <filter id="earthGlow"><feGaussianBlur stdDeviation="3.2" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <circle cx="180" cy="180" r="139" fill="none" stroke="#75edff" strokeOpacity=".24" strokeDasharray="2 9" />
        <circle cx="180" cy="180" r="127" fill="url(#earthFill)" stroke="url(#earthStroke)" strokeWidth="1.6" filter="url(#earthGlow)" />
        <g clipPath="url(#earthClip)" className="earth-rotation">
          <g fill="none" stroke="#8df3ff" strokeWidth="1" opacity=".72">
            <ellipse cx="180" cy="180" rx="37" ry="127" />
            <ellipse cx="180" cy="180" rx="76" ry="127" />
            <ellipse cx="180" cy="180" rx="108" ry="127" />
            <ellipse cx="180" cy="180" rx="127" ry="43" />
            <ellipse cx="180" cy="180" rx="127" ry="82" />
            <path d="M53 180H307 M64 124H296 M64 236H296 M91 82H269 M91 278H269" opacity=".55" />
          </g>
          <g fill="#9df8ff" fillOpacity=".18" stroke="#b4fbff" strokeWidth="1.1" className="earth-continents">
            <path d="M93 91l18-13 19 4 11 13-7 13-19 5-8 17-17-5-10-17z M145 67l20-12 24 8 11 18-9 15-18 2-8 17-17-8-10-18z M204 89l17-9 24 8 8 16-12 12-4 20-17 7-13-16-13-8z M112 151l15-9 19 5 9 18-11 13-5 24-16 9-15-17 1-23z M177 151l18-12 21 7 11 17-8 17-1 24-19 13-16-13-1-27-12-10z M231 205l16-8 17 12 5 18-15 15-17-5-12-15z M126 238l17-8 18 8 8 19-15 15-19-5-12-14z" />
          </g>
          <path d="M55 162 Q180 130 305 162" fill="none" stroke="#e5ffff" strokeWidth="2" opacity=".75" className="earth-scan" />
          <path d="M65 214 Q180 240 295 214" fill="none" stroke="#78eaff" strokeWidth="1" opacity=".6" />
          <g fill="#e4ffff" filter="url(#earthGlow)">
            <circle cx="113" cy="117" r="2.4" /><circle cx="223" cy="132" r="2" /><circle cx="191" cy="222" r="2.2" /><circle cx="260" cy="190" r="2" /><circle cx="143" cy="264" r="1.8" />
          </g>
        </g>
        <circle cx="180" cy="180" r="127" fill="none" stroke="#b7ffff" strokeWidth="1.5" opacity=".85" />
        <circle cx="180" cy="180" r="145" fill="none" stroke="#67eaff" strokeWidth=".8" strokeDasharray="3 11" opacity=".65" />
      </svg>
      <div className="beam-cone" />
      <div className="projector">
        <span className="projector-light" />
        <span className="projector-rim" />
        <span className="projector-core" />
      </div>
      <div className="projector-shadow" />
      <div className="stage-coordinate coord-a">LAT 28.67° N</div>
      <div className="stage-coordinate coord-b">LONG 77.43° E</div>
      <div className="stage-coordinate coord-c">SYSTEM ONLINE <i /></div>
    </div>
  );
}

export default function TechOrbitSection() {
  return (
    <section id="technology" className="tech-showcase" aria-labelledby="tech-showcase-title">
      <style>{`
        .tech-showcase{--aqua:#8af9ef;--muted:#91a0b4;position:relative;isolation:isolate;overflow:hidden;padding:clamp(76px,9vw,124px) 24px 82px;color:#f5f8ff;background:#05070d}
        .tech-showcase:before{content:"";position:absolute;inset:0;z-index:-2;opacity:.42;pointer-events:none;background-image:radial-gradient(1px 1px at 12% 18%,#d7ffff 98%,transparent),radial-gradient(1px 1px at 76% 27%,#9ecbff 98%,transparent),radial-gradient(1px 1px at 38% 78%,#b7ffff 98%,transparent),radial-gradient(1px 1px at 91% 83%,#a6c7ff 98%,transparent);background-size:230px 210px,270px 240px,310px 270px,250px 230px}
        .tech-showcase:after{content:"";position:absolute;z-index:-1;inset:0;background:radial-gradient(ellipse at 74% 22%,rgba(26,131,160,.17),transparent 34%),radial-gradient(ellipse at 18% 68%,rgba(93,67,174,.10),transparent 32%);pointer-events:none}
        .showcase-shell{width:min(1180px,100%);margin:0 auto}
        .showcase-hero{display:grid;grid-template-columns:minmax(0,.92fr) minmax(420px,1.08fr);align-items:center;gap:34px;min-height:570px}
        .showcase-copy{position:relative;z-index:2;padding:20px 0}
        .showcase-kicker{display:inline-flex;align-items:center;gap:9px;padding:8px 12px;border:1px solid rgba(138,249,239,.22);border-radius:99px;background:rgba(138,249,239,.055);color:var(--aqua);font-size:9px;font-weight:800;letter-spacing:2px}
        .showcase-kicker i{width:6px;height:6px;border-radius:50%;background:#83fff1;box-shadow:0 0 12px #83fff1;animation:showPulse 1.8s infinite}
        .showcase-copy h2{max-width:650px;margin:24px 0 18px;font-size:clamp(42px,5.3vw,70px);font-weight:850;line-height:.99;letter-spacing:-3.8px}
        .showcase-copy h2 span{display:block;background:linear-gradient(100deg,#8affef 0%,#82b9ff 52%,#b49aff 100%);background-clip:text;-webkit-background-clip:text;color:transparent}
        .showcase-copy>p{max-width:480px;margin:0;color:#98a5b6;font-size:14px;line-height:1.9}
        .showcase-actions{display:flex;align-items:center;gap:13px;margin-top:30px}
        .showcase-primary,.showcase-secondary{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:45px;padding:0 17px;border-radius:7px;font-size:11px;font-weight:750;text-decoration:none;transition:transform .25s,border-color .25s,box-shadow .25s}
        .showcase-primary{color:#061016;background:linear-gradient(100deg,#91fff1,#80baff);box-shadow:0 8px 28px rgba(86,228,235,.17)}
        .showcase-secondary{border:1px solid rgba(172,198,220,.2);color:#c6d1df;background:rgba(255,255,255,.025)}
        .showcase-primary:hover,.showcase-secondary:hover{transform:translateY(-3px)}
        .showcase-secondary:hover{border-color:rgba(138,249,239,.55)}
        .showcase-proof{display:flex;flex-wrap:wrap;gap:22px;margin-top:37px;padding-top:22px;border-top:1px solid rgba(157,186,209,.13)}
        .proof-item strong{display:block;color:#effcff;font-size:20px;letter-spacing:-.6px}
        .proof-item span{display:block;margin-top:4px;color:#738397;font-size:9px;letter-spacing:1.1px;text-transform:uppercase}
        .holo-stage{position:relative;min-height:540px;display:grid;place-items:center;overflow:hidden;isolation:isolate}
        .stage-stars{position:absolute;inset:0;opacity:.55;background-image:radial-gradient(1px 1px at 17% 23%,#d7ffff 98%,transparent),radial-gradient(1px 1px at 82% 18%,#a4dfff 98%,transparent),radial-gradient(1px 1px at 72% 72%,#d7ffff 98%,transparent),radial-gradient(1px 1px at 25% 75%,#b2e8ff 98%,transparent);background-size:170px 150px,210px 190px,230px 200px,190px 170px;pointer-events:none}
        .stage-grid{position:absolute;left:5%;right:5%;bottom:8%;height:35%;opacity:.34;background-image:linear-gradient(rgba(89,225,242,.17) 1px,transparent 1px),linear-gradient(90deg,rgba(89,225,242,.17) 1px,transparent 1px);background-size:34px 24px;transform:perspective(270px) rotateX(62deg);transform-origin:bottom;mask-image:linear-gradient(to top,black,transparent 92%)}
        .globe-halo{position:absolute;width:320px;height:320px;border-radius:50%;background:rgba(37,193,239,.10);filter:blur(58px);animation:haloBreathe 4s ease-in-out infinite}
        .hero-globe{position:relative;z-index:3;width:min(390px,82%);overflow:visible;filter:drop-shadow(0 0 10px rgba(97,235,255,.75)) drop-shadow(0 0 38px rgba(37,175,255,.33));animation:heroGlobeFloat 5s ease-in-out infinite}
        .earth-rotation{transform-origin:180px 180px;animation:earthRotate 24s linear infinite}.earth-continents{animation:earthLand 12s ease-in-out infinite alternate}.earth-scan{animation:scanTravel 4s ease-in-out infinite alternate}
        .orbit{position:absolute;z-index:2;left:50%;top:48%;width:440px;height:150px;border:1px solid rgba(112,239,255,.35);border-radius:50%;transform:translate(-50%,-50%) rotate(-24deg);box-shadow:0 0 17px rgba(77,222,255,.09),inset 0 0 15px rgba(77,222,255,.06)}
        .orbit-two{width:470px;height:180px;transform:translate(-50%,-50%) rotate(54deg);border-color:rgba(147,157,255,.25);animation:orbitTurn 18s linear infinite}.orbit-three{width:390px;height:125px;transform:translate(-50%,-50%) rotate(88deg);border-style:dashed;border-color:rgba(112,239,255,.24);animation:orbitTurn 28s linear infinite reverse}
        .beam-cone{position:absolute;z-index:1;left:50%;top:57%;width:210px;height:145px;transform:translateX(-50%);clip-path:polygon(43% 0,57% 0,100% 100%,0 100%);background:linear-gradient(to bottom,rgba(105,239,255,.17),rgba(105,239,255,.025));filter:blur(8px);animation:beamBreathe 3s ease-in-out infinite}
        .projector{position:absolute;z-index:4;left:50%;top:78%;width:138px;height:49px;transform:translateX(-50%);border:1px solid rgba(147,249,255,.75);border-radius:50%;background:radial-gradient(ellipse at 50% 20%,#baffff 0%,#3bdcf5 12%,#12637b 35%,#091b29 68%,#030911 100%);box-shadow:0 9px 0 #06121d,0 15px 28px rgba(0,0,0,.65),0 0 32px rgba(54,220,255,.48),inset 0 2px 8px rgba(205,255,255,.65)}
        .projector-light{position:absolute;left:50%;top:-5px;width:46px;height:13px;transform:translateX(-50%);border-radius:50%;background:#d5ffff;box-shadow:0 0 14px #67edff,0 0 35px #38cfff}.projector-rim{position:absolute;inset:7px 17px 13px;border:1px solid rgba(173,255,255,.5);border-radius:50%}.projector-core{position:absolute;left:50%;top:14px;width:17px;height:8px;transform:translateX(-50%);border-radius:50%;background:#e7ffff;box-shadow:0 0 12px #a4faff}
        .projector-shadow{position:absolute;z-index:0;left:50%;top:84%;width:220px;height:30px;transform:translateX(-50%);border-radius:50%;background:rgba(0,0,0,.65);filter:blur(14px)}
        .stage-coordinate{position:absolute;z-index:5;color:#7f9aaa;font-size:8px;font-weight:750;letter-spacing:1.6px}.coord-a{top:17%;left:4%}.coord-b{top:22%;right:3%}.coord-c{right:5%;bottom:14%;display:flex;align-items:center;gap:7px}.coord-c i{width:6px;height:6px;border-radius:50%;background:#78ffd4;box-shadow:0 0 10px #78ffd4}
        .system-heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin:42px 0 22px;padding-top:28px;border-top:1px solid rgba(157,186,209,.13)}
        .system-heading small{display:block;margin-bottom:10px;color:var(--aqua);font-size:9px;font-weight:800;letter-spacing:2.2px}.system-heading h3{margin:0;color:#f1f6ff;font-size:clamp(25px,3vw,36px);font-weight:800;letter-spacing:-1.4px}.system-heading p{max-width:390px;margin:0;color:#7f8da0;font-size:11px;line-height:1.8;text-align:right}
        .system-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
        .system-card{--accent:#8af9ef;position:relative;min-height:218px;overflow:hidden;padding:20px;border:1px solid rgba(145,177,201,.15);border-radius:12px;background:linear-gradient(145deg,rgba(18,29,44,.84),rgba(7,12,21,.9));box-shadow:inset 0 1px rgba(255,255,255,.035);transition:transform .35s,border-color .35s,background .35s,box-shadow .35s}
        .system-card:before{content:"";position:absolute;top:0;left:18px;width:70px;height:1px;background:linear-gradient(90deg,transparent,var(--accent),transparent);box-shadow:0 0 15px var(--accent);opacity:.8}
        .system-card:after{content:"";position:absolute;right:-50px;top:-65px;width:150px;height:150px;border-radius:50%;background:var(--accent);opacity:.055;filter:blur(35px);transition:opacity .35s}
        .system-card:hover{transform:translateY(-6px);border-color:color-mix(in srgb,var(--accent) 48%,transparent);background:linear-gradient(145deg,rgba(22,39,56,.95),rgba(7,13,23,.96));box-shadow:0 20px 45px rgba(0,0,0,.28),0 0 28px color-mix(in srgb,var(--accent) 9%,transparent)}.system-card:hover:after{opacity:.13}
        .system-card.mint{--accent:#86fff0}.system-card.blue{--accent:#7ebaff}.system-card.violet{--accent:#b19aff}.system-card.amber{--accent:#ffc98b}.system-card.cyan{--accent:#77e9ff}.system-card.pink{--accent:#f4a8e5}
        .system-card-top{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;margin-bottom:21px}.system-icon{display:grid;place-items:center;width:39px;height:39px;border:1px solid color-mix(in srgb,var(--accent) 30%,transparent);border-radius:10px;color:var(--accent);background:color-mix(in srgb,var(--accent) 8%,transparent);box-shadow:0 0 22px color-mix(in srgb,var(--accent) 10%,transparent)}.system-number{color:#66788c;font-size:10px;font-weight:800;letter-spacing:1.5px}.system-card small{position:relative;z-index:1;color:var(--accent);font-size:8px;font-weight:800;letter-spacing:1.6px}.system-card h4{position:relative;z-index:1;margin:7px 0 8px;color:#f1f6ff;font-size:16px;font-weight:750;letter-spacing:-.35px}.system-card p{position:relative;z-index:1;max-width:340px;min-height:38px;margin:0;color:#8998aa;font-size:11px;line-height:1.7}.system-stack{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:6px;margin-top:15px}.system-stack span{padding:5px 8px;border:1px solid rgba(155,190,210,.13);border-radius:5px;color:#aab9c8;background:rgba(255,255,255,.025);font-size:9px}
        .tech-footer{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-top:25px;padding-top:19px;border-top:1px solid rgba(157,186,209,.13)}.tech-footer-label{display:flex;align-items:center;gap:8px;color:#728398;font-size:8px;font-weight:800;letter-spacing:1.7px}.tech-footer-links{display:flex;gap:18px;flex-wrap:wrap}.tech-footer-links a{display:inline-flex;align-items:center;gap:6px;color:#aab7c7;font-size:10px;text-decoration:none;transition:color .2s}.tech-footer-links a:hover{color:var(--aqua)}.tech-footer-note{color:#59697b;font-size:8px;letter-spacing:.7px;text-align:right}
        @keyframes showPulse{50%{opacity:.35}}@keyframes haloBreathe{0%,100%{opacity:.65;transform:scale(.9)}50%{opacity:1;transform:scale(1.12)}}@keyframes heroGlobeFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes earthRotate{to{transform:rotate(360deg)}}@keyframes earthLand{from{opacity:.6}to{opacity:1}}@keyframes scanTravel{from{transform:translateY(-20px);opacity:.15}to{transform:translateY(25px);opacity:.85}}@keyframes orbitTurn{to{rotate:360deg}}@keyframes beamBreathe{0%,100%{opacity:.55;scale:.9 1}50%{opacity:1;scale:1.08 1}} 
        @media(max-width:900px){.showcase-hero{grid-template-columns:1fr 1fr;gap:10px;min-height:490px}.showcase-copy h2{font-size:clamp(38px,5.2vw,55px)}.holo-stage{min-height:460px}.orbit{width:360px;height:130px}.orbit-two{width:390px;height:155px}.system-card{padding:17px;min-height:225px}}
        @media(max-width:680px){.tech-showcase{padding:70px 17px 55px}.showcase-hero{grid-template-columns:1fr;gap:0;min-height:0}.showcase-copy{padding:5px 0 0}.showcase-copy h2{max-width:520px;font-size:clamp(43px,11vw,61px);letter-spacing:-2.8px}.showcase-copy>p{font-size:13px}.showcase-proof{margin-top:24px;padding-top:17px;gap:25px}.proof-item strong{font-size:18px}.holo-stage{min-height:420px;margin-top:8px}.hero-globe{width:min(340px,78%)}.orbit{width:min(390px,98%);height:125px}.orbit-two{width:min(420px,104%);height:150px}.orbit-three{width:min(350px,88%);height:110px}.projector{top:79%;width:120px}.beam-cone{top:57%;height:130px}.coord-a{top:12%;left:2%}.coord-b{top:18%;right:1%}.coord-c{bottom:11%;right:2%}.system-heading{display:block;margin-top:25px}.system-heading p{margin-top:10px;text-align:left}.system-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.system-card{min-height:230px;padding:14px}.system-card-top{margin-bottom:16px}.system-card h4{font-size:14px}.system-card p{font-size:10px;min-height:57px}.system-stack span{font-size:8px;padding:4px 6px}.tech-footer{align-items:flex-start;flex-direction:column}.tech-footer-note{text-align:left}}
        @media(max-width:390px){.showcase-actions{flex-wrap:wrap}.showcase-primary,.showcase-secondary{min-height:42px;padding:0 13px}.holo-stage{min-height:360px}.system-grid{grid-template-columns:1fr}.system-card{min-height:0}.system-card p{min-height:0}.system-card-top{margin-bottom:12px}.stage-coordinate{font-size:7px}}
        @media(prefers-reduced-motion:reduce){.tech-showcase *, .tech-showcase *:before,.tech-showcase *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
      `}</style>

      <div className="showcase-shell">
        <div className="showcase-hero">
          <div className="showcase-copy">
            <div className="showcase-kicker"><i /> MY DIGITAL ENGINEERING UNIVERSE</div>
            <h2 id="tech-showcase-title">Ideas into <span>Digital Reality.</span></h2>
            <p>
              I bring design, development and technology together to build meaningful digital experiences — from the first line of code to a live product.
            </p>
            <div className="showcase-actions">
              <a className="showcase-primary" href="#tech-systems">Explore my tech stack <ArrowDownRight size={15} /></a>
              <a className="showcase-secondary" href="mailto:hello@deepanshusoni.in">Let&apos;s build together <ArrowUpRight size={14} /></a>
            </div>
            <div className="showcase-proof">
              <div className="proof-item"><strong>3+ Years</strong><span>Hands-on experience</span></div>
              <div className="proof-item"><strong>Full Stack</strong><span>End-to-end workflow</span></div>
              <div className="proof-item"><strong>06 Layers</strong><span>Connected expertise</span></div>
            </div>
          </div>
          <HolographicGlobe />
        </div>

        <div id="tech-systems" className="system-heading">
          <div><small><Sparkles size={12} style={{display:"inline",marginRight:7}} />THE SYSTEM BEHIND THE EXPERIENCE</small><h3>One connected ecosystem.</h3></div>
          <p>Every layer has a role. Together, they turn an idea into a complete, reliable digital product.</p>
        </div>

        <div className="system-grid">
          {systems.map((item) => {
            const Icon = item.icon;
            return (
              <article className={`system-card ${item.color}`} key={item.number}>
                <div className="system-card-top"><div className="system-icon"><Icon size={19} strokeWidth={1.7} /></div><span className="system-number">{item.number} / 06</span></div>
                <small>{item.category}</small>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <div className="system-stack">{item.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </article>
            );
          })}
        </div>

        <div className="tech-footer">
          <div className="tech-footer-label"><Layers3 size={14} /> BUILT WITH PURPOSE · ENGINEERED WITH CARE</div>
          <div className="tech-footer-links">
            <a href="https://www.linkedin.com/in/deepsoni4u/" target="_blank" rel="noopener noreferrer"><Globe2 size={13} /> LinkedIn <ArrowUpRight size={11} /></a>
            <a href="mailto:hello@deepanshusoni.in"><Mail size={13} /> Email <ArrowUpRight size={11} /></a>
          </div>
          <div className="tech-footer-note">DESIGNED & DEVELOPED BY DEEPANSHU SONI</div>
        </div>
      </div>
    </section>
  );
}
