import React, { useState, useEffect, useRef } from "react";

import TONLensthumb from "./assets/TONLens.png";
import sehatthumb from "./assets/sehat_connect.png";
import peanutButterVideo from "./assets/peanut_butter.mp4";
import peanutButterThumb from "./assets/peanut_thumbnail.png";
import skinGlowVideo from "./assets/skin_glow.mp4";
import skinGlowThumb from "./assets/skinglow.png";
import skinGlowUgcVideo from "./assets/skin_glow_ugc.mp4";
import skinGlowUgcThumb from "./assets/glow.png";
import chaudharyVideo from "./assets/chaudhary_drink.mp4";
import chaudharyThumb from "./assets/chaudhary_pic.png";
import vpaVideo from "./assets/VPA_proteinWater.mp4";
import vpaThumb from "./assets/vpa.png";

// ============================================================================
// Muhammad Umer Farooq - Portfolio v4
//
// EVERYTHING YOU EDIT IS IN "DATA". The layout renders only what you fill in:
// empty stats, testimonials, or client lists simply do not appear. Never
// invent numbers or quotes; an empty section is better than a fake one.
//
// Video entries:
//   kind: "mp4"     -> src is a direct .mp4 URL. Card shows a hover preview
//                      (muted). Click to play with sound and controls.
//                      Optional thumb: poster image URL.
//   kind: "youtube" -> src is the YouTube video ID (the part after v=).
//   kind: "link"    -> src is any URL (TikTok, Instagram, Drive).
//                      Optional thumb: image URL shown on the card.
//
// When you migrate to Next.js, also do (not possible in this preview):
//   1. Contact form -> POST to /api/contact wired to Resend or EmailJS.
//   2. next/image for photos and screenshots.
//   3. SEO metadata: title, description, Open Graph, Twitter card.
//   4. Analytics (Vercel Analytics or Plausible).
//   5. Custom 404 page.
// ============================================================================

const DATA = {
  headline: "UGC ads and web apps that help brands grow.",
  name: "Muhammad Umer Farooq",
  shortName: "Umer Farooq",
  roles: "UGC creator · ad strategist · full stack developer",
  intro:
    "I create organic-style video ads for e-commerce brands and build web applications with React, Next.js, and PostgreSQL. Computer Science student at UET Taxila, working with clients anywhere.",

  photoUrl: "", // <- URL or /photo.jpg. A real portrait, not a render.

  email: "fumer4095@gmail.com",
  whatsapp: "+923293166436", // <- digits only with country code, e.g. "923001234567"
  scheduleUrl: "", // <- Calendly or Cal.com link, or leave ""
  responseTime: "Usually replies within 24 hours",
  cvUrl: "/resume.pdf",

  // Fill ONLY with numbers that are true. Leave [] to hide the whole row.
  stats: [
    // { value: "15+", label: "UGC videos delivered" },
    // { value: "5", label: "Web apps shipped" },
    // { value: "100K+", label: "Organic ad views" },
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/umerf23" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/umer-farooq-876b60360/" },
    { label: "Instagram", url: "https://www.instagram.com/umer_farooq_03/ " },
  ],

  // ---- CREATIVE WORK -------------------------------------------------------
  videos: [
    {
      title: "Chocolate peanut butter ad",
      brand: "MyFitness",
      duration: "15s",
      platform: "Facebook",
      kind: "mp4",
      src: peanutButterVideo,
      thumb: peanutButterThumb,
      note: "Hook-first product demo, shot handheld for a native feel.",
    },
    {
      title: "Watermelon glow before and after ad",
      brand: "skin glow",
      duration: "15s",
      platform: "Facebook",
      kind: "mp4",
      src: skinGlowVideo,
      thumb: skinGlowThumb,
      note: "Hook-first product demo, shot handheld for a native feel.",
    },
    {
      title: "Unboxing / First Impression UGC ad",
      brand: "skin glow",
      duration: "15s",
      platform: "Facebook",
      kind: "mp4",
      src: skinGlowUgcVideo,
      thumb: skinGlowUgcThumb,
      note: "Hook-first product demo, shot handheld for a native feel.",
    },
    {
      title: "Gym Lifestyle UGC / Testimonial",
      brand: "VPA Protein Water",
      duration: "15s",
      platform: "Facebook",
      kind: "mp4",
      src: chaudharyVideo,
      thumb: chaudharyThumb,
      note: "Hook-first product demo, shot handheld for a native feel.",
    },
    {
      title: "Gym Lifestyle UGC / Testimonial",
      brand: "VPA Protein Water",
      duration: "15s",
      platform: "Facebook",
      kind: "mp4",
      src: vpaVideo,
      thumb: vpaThumb,
      note: "Hook-first product demo, shot handheld for a native feel.",
    }
  ],

  // ---- DEVELOPMENT ---------------------------------------------------------
  projects: [
    {
      title: "TONLens — Telegram crypto research assistant",
      year: "2026",
      stack: "Next.js, TypeScript, Tailwind CSS, TON Connect",
      screenshot: TONLensthumb,
      problem: "TON ecosystem users have to leave Telegram and dig through block explorers and scattered docs just to understand a project, wallet, or token.",
      solution: "Built a Telegram-native bot plus Mini App that answers research questions in place, pairing AI-generated structured analysis with TON Connect wallet auth and TON micropayments to unlock deeper premium reports.",
      results: "",
      github: "https://github.com/umerf23/TONLens",
      live: "https://ton-lens.vercel.app/",
    },
    {
      title: "Sehat Connect — AI telemedicine for rural Pakistan",
      year: "2026",
      stack: "Next.js 14, LangChain + Groq (Llama 3.3), Supabase, Jitsi Meet",
      screenshot: sehatthumb,
      problem: "Rural patients and Lady Health Workers have no fast way to reach a qualified doctor, and Urdu-language and connectivity gaps make it worse.",
      solution: "Built an Urdu/English AI triage chatbot that logs symptoms and vitals, matches patients to the least-loaded doctor by specialty, and hands off into a live Jitsi video consultation — with structured prescriptions and PDF export, follow-up reminders, offline intake queuing, and hardened Postgres security (RLS, rate limiting, signed sessions).",
      results: "",
      github: "https://github.com/umerf23/sehat-connect-pk",
      live: "https://sehat-connect-pk.vercel.app/",
    },
    {
      title: "findIt — lost & found platform",
      year: "2026",
      stack: "JavaScript, Express, SQL Server (T-SQL), JWT",
      screenshot: "",
      problem: "Lost-and-found reports get scattered across group chats and noticeboards, so items rarely find their way back to the right person.",
      solution: "Built a full-stack reporting platform: an Express/JWT API with image uploads for lost and found listings, an admin layer, and a matching route that surfaces likely pairs, backed by a SQL Server schema with dedicated migrations for items, claims, and concurrency-safe claim handling.",
      results: "",
      github: "https://github.com/umerf23/findit",
      live: "",
    },
    {
      title: "Vector Vault — ride-sharing backend algorithm",
      year: "2026",
      stack: "C++, custom data structures",
      screenshot: "",
      problem: "Wanted to understand how a ride-hailing backend actually matches riders to drivers and computes routes, instead of leaning on a library for it.",
      solution: "Built an Uber-style backend core from scratch in C++: a city graph with Dijkstra and A* pathfinding for routes and ETAs, hand-rolled HashMap/LinkedList/MinHeap structures for driver, rider, and ride bookkeeping, plus CSV-backed persistence and a full driver/rider account and ride-request flow.",
      results: "",
      github: "https://github.com/umerf23/Vector-vault-ride-sharing-backend-algorithm",
      live: "",
    },
    {
      title: "Multi-dimensional reservation system",
      year: "2026",
      stack: "C++, OOP",
      screenshot: "",
      problem: "Most booking-system class projects only handle one kind of reservation, which doesn't really test whether the design generalizes.",
      solution: "Designed one OOP reservation engine with a base Reservation class extended by Airplane, Train, Movie, and PSL (cricket) ticket bookings, each with category-based pricing (Economy/Business/VIP), plus a user account layer with registration/login and file-based persistence per booking type.",
      results: "",
      github: "https://github.com/umerf23/-Multi-dimensional-reservation-system",
      live: "",
    },
  ],

  whyMe: [
    ["Two crafts, one person", "The same person who writes your ad hook can build your landing page. Nothing is lost in handoff."],
    ["Platform-native style", "My UGC is shot and cut to look organic, not like an ad, because that is what converts."],
    ["Fast, direct communication", "You talk to me, not an account manager. Updates at every stage."],
    ["Performance focused", "Mobile-first builds, fast load times, and edits paced for retention."],
  ],

  // Render only with real quotes and permission. Leave [] to hide.
  testimonials: [
    // { quote: "Umer's ad doubled our click-through in a week.", name: "Client Name", company: "Brand Co", photo: "" },
  ],

  process: [
    ["Discovery", "We agree on the goal, the audience, and the one number you want to move."],
    ["Script", "Hooks and beats written for the first three seconds, not the last."],
    ["Production", "Shooting the footage or building the interface."],
    ["Editing", "Cuts, captions, and pacing that feel native to the platform."],
    ["Delivery", "Final files, two revision rounds, and a clean handoff."],
  ],

  skills: {
    Frontend: "HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS",
    Backend: "Node.js, Express, PostgreSQL, Supabase",
    Video: "CapCut, Kling, Pika",
    Other: "Figma, Git, Docker",
  },
};

// ============================================================================
// Layout below. You should not need to edit past this line.
// ============================================================================

const C = {
  bg: "#0B0B0F",
  panel: "#111318",
  text: "#EDEDEF",
  muted: "#8A8F98",
  faint: "#55595F",
  line: "#1E2025",
  accent: "#6D6AF0",
};

const MONO = "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace";
const PLACEHOLDER_HOST = "example.com";

const isPlaceholderUrl = (src) => !src || src.includes(PLACEHOLDER_HOST);
const isValidEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

const GLOBAL_CSS = `
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  ::selection { background: ${C.accent}; color: #fff; }

  .pf a { color: ${C.text}; }
  .pf a.quiet { color: ${C.muted}; text-decoration: none; }
  .pf a.quiet:hover, .pf a.quiet:focus-visible { color: ${C.text}; }
  .pf a.ul {
    text-decoration: underline;
    text-decoration-color: ${C.faint};
    text-underline-offset: 4px;
    transition: text-decoration-color .15s ease;
  }
  .pf a.ul:hover, .pf a.ul:focus-visible { text-decoration-color: ${C.accent}; }

  .pf :focus-visible { outline: 2px solid ${C.accent}; outline-offset: 3px; border-radius: 2px; }

  .pf .field {
    width: 100%;
    background: transparent;
    border: none;
    border-bottom: 1px solid ${C.line};
    border-radius: 0;
    padding: 12px 0;
    color: ${C.text};
    font-size: 16px;
    font-family: inherit;
  }
  .pf .field::placeholder { color: ${C.faint}; }
  .pf .field:focus { outline: none; border-bottom-color: ${C.accent}; }

  .pf .row { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; }

  .pf .card {
    background: ${C.panel};
    border: 1px solid ${C.line};
    border-radius: 10px;
    overflow: hidden;
    transition: transform .18s ease, border-color .18s ease;
  }
  .pf .card:hover { transform: translateY(-3px); border-color: ${C.faint}; }

  .pf .btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 11px 22px; border-radius: 6px;
    font-size: 15px; font-weight: 600; font-family: inherit;
    cursor: pointer; text-decoration: none;
    border: 1px solid ${C.line}; color: ${C.text}; background: transparent;
    transition: border-color .15s ease, background .15s ease;
  }
  .pf .btn:hover { border-color: ${C.faint}; }
  .pf .btn.primary { background: ${C.text}; color: ${C.bg}; border-color: ${C.text}; }
  .pf .btn.primary:hover { background: #fff; }

  .pf .reveal { opacity: 0; transform: translateY(18px); transition: opacity .55s ease, transform .55s ease; }
  .pf .reveal.in { opacity: 1; transform: none; }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .pf .reveal { opacity: 1; transform: none; transition: none; }
    .pf .card:hover { transform: none; }
  }

  @media (max-width: 640px) {
    .pf .hero-grid { grid-template-columns: 1fr !important; }
    .pf .project-grid { grid-template-columns: 1fr !important; }
  }
`;

// --- reveal on scroll -------------------------------------------------------

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={"reveal" + (inView ? " in" : "")} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

// --- building blocks --------------------------------------------------------

function Wrap({ children, id, as: Tag = "section" }) {
  return (
    <Tag id={id} style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>
      {children}
    </Tag>
  );
}

function SectionTitle({ children }) {
  return (
    <h2
      style={{
        fontSize: 13,
        fontFamily: MONO,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: C.faint,
        fontWeight: 500,
        margin: "0 0 32px",
        paddingTop: 88,
      }}
    >
      {children}
    </h2>
  );
}

function ExtLink({ href, children }) {
  const external = href.startsWith("http");
  return (
    <a className="ul" href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

// --- hero -------------------------------------------------------------------

function Hero() {
  const hasPhoto = Boolean(DATA.photoUrl);
  return (
    <Wrap>
      <div
        className="hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: hasPhoto ? "1fr 260px" : "1fr",
          gap: 40,
          alignItems: "center",
          padding: "72px 0 24px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.12,
              margin: 0,
              maxWidth: 640,
            }}
          >
            {DATA.headline}
          </h1>
          <p style={{ fontSize: 17, color: C.text, margin: "22px 0 0", fontWeight: 600 }}>{DATA.name}</p>
          <p style={{ fontFamily: MONO, fontSize: 13.5, color: C.accent, margin: "6px 0 0" }}>{DATA.roles}</p>
          <p style={{ fontSize: 17, color: C.muted, lineHeight: 1.7, maxWidth: 600, margin: "18px 0 0" }}>
            {DATA.intro}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            <a className="btn primary" href="#contact">Start a project</a>
            <a className="btn" href="#creative">See my work</a>
            <a className="btn" href={DATA.cvUrl}>Download CV</a>
          </div>
        </div>

        {hasPhoto ? (
          <img
            src={DATA.photoUrl}
            alt={DATA.name}
            loading="lazy"
            style={{
              width: "100%",
              maxWidth: 260,
              aspectRatio: "4 / 5",
              objectFit: "cover",
              borderRadius: 12,
              border: `1px solid ${C.line}`,
              justifySelf: "end",
            }}
          />
        ) : null}
      </div>
      {!hasPhoto && (
        <p style={{ fontFamily: MONO, fontSize: 12, color: C.faint, margin: "0 0 8px" }}>
          Add DATA.photoUrl with a real portrait. A face is the single biggest trust signal on this page.
        </p>
      )}
    </Wrap>
  );
}

// --- stats (renders only if filled with true numbers) -----------------------

function Stats() {
  if (!DATA.stats.length) return null;
  return (
    <Wrap>
      <Reveal>
        <div
          style={{
            display: "flex",
            gap: "18px 56px",
            flexWrap: "wrap",
            borderTop: `1px solid ${C.line}`,
            borderBottom: `1px solid ${C.line}`,
            padding: "26px 0",
            marginTop: 40,
          }}
        >
          {DATA.stats.map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.value}</div>
              <div style={{ fontFamily: MONO, fontSize: 12.5, color: C.muted, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </Wrap>
  );
}

// --- creative work: visual video cards --------------------------------------

function VideoCard({ v }) {
  const videoRef = useRef(null);
  const [manual, setManual] = useState(false);
  const placeholder = isPlaceholderUrl(v.src);
  const isMp4 = v.kind === "mp4" && !placeholder;
  const isYt = v.kind === "youtube" && v.src && v.src.length < 20;

  const hoverPlay = () => {
    if (isMp4 && !manual && videoRef.current) videoRef.current.play().catch(() => {});
  };
  const hoverStop = () => {
    if (isMp4 && !manual && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };
  const activate = () => {
    if (isMp4 && !manual) {
      setManual(true);
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <article className="card">
      {/* media area */}
      {isMp4 ? (
        <video
          ref={videoRef}
          src={v.src}
          poster={v.thumb || undefined}
          muted={!manual}
          loop={!manual}
          controls={manual}
          playsInline
          preload="metadata"
          onMouseEnter={hoverPlay}
          onMouseLeave={hoverStop}
          onClick={activate}
          style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "cover", display: "block", background: "#000", cursor: manual ? "default" : "pointer" }}
        />
      ) : isYt ? (
        <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
          <iframe
            title={v.title}
            loading="lazy"
            src={`https://www.youtube.com/embed/${v.src}`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <a
          href={placeholder ? undefined : v.src}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "block", position: "relative", textDecoration: "none" }}
          aria-label={placeholder ? undefined : `Watch ${v.title} on ${v.platform}`}
        >
          {v.thumb ? (
            <img
              src={v.thumb}
              alt={v.title}
              loading="lazy"
              style={{ width: "100%", aspectRatio: "9 / 16", objectFit: "cover", display: "block" }}
            />
          ) : (
            <div
              style={{
                aspectRatio: "9 / 16",
                display: "grid",
                placeItems: "center",
                background: `linear-gradient(170deg, #14161C, #0D0F13)`,
                color: C.faint,
                fontFamily: MONO,
                fontSize: 12,
                textAlign: "center",
                padding: 20,
              }}
            >
              {placeholder ? "Add src and thumb in DATA.videos" : "Watch on " + v.platform}
            </div>
          )}
          {!placeholder && (
            <span
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: 52,
                height: 52,
                borderRadius: "50%",
                background: "rgba(0,0,0,0.55)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                <path d="M7 4l13 8-13 8z" />
              </svg>
            </span>
          )}
        </a>
      )}

      {/* text area */}
      <div style={{ padding: 16 }}>
        <h3 style={{ fontSize: 15.5, fontWeight: 600, margin: 0 }}>{v.title}</h3>
        <p style={{ fontFamily: MONO, fontSize: 12, color: C.muted, margin: "7px 0 0" }}>
          {v.brand} · {v.duration} · {v.platform}
        </p>
        {v.note && <p style={{ color: C.muted, fontSize: 13.5, lineHeight: 1.55, margin: "8px 0 0" }}>{v.note}</p>}
      </div>
    </article>
  );
}

function CreativeWork() {
  return (
    <Wrap id="creative">
      <SectionTitle>Creative work</SectionTitle>
      <p style={{ color: C.muted, fontSize: 16, margin: "-16px 0 30px", maxWidth: 620, lineHeight: 1.6 }}>
        UGC videos, Facebook and TikTok ads, Instagram reels, and product commercials.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 18,
        }}
      >
        {DATA.videos.map((v, i) => (
          <Reveal key={v.title} delay={i * 70}>
            <VideoCard v={v} />
          </Reveal>
        ))}
      </div>
    </Wrap>
  );
}

// --- development: case-study project cards ----------------------------------

function ProjectCard({ p }) {
  return (
    <article className="card">
      {p.screenshot ? (
        <img
          src={p.screenshot}
          alt={`${p.title} screenshot`}
          loading="lazy"
          style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", objectPosition: "top", display: "block", borderBottom: `1px solid ${C.line}` }}
        />
      ) : (
        <div
          style={{
            aspectRatio: "16 / 9",
            display: "grid",
            placeItems: "center",
            background: `linear-gradient(170deg, #14161C, #0D0F13)`,
            color: C.faint,
            fontFamily: MONO,
            fontSize: 12,
            borderBottom: `1px solid ${C.line}`,
          }}
        >
          Add screenshot in DATA.projects
        </div>
      )}
      <div style={{ padding: 20 }}>
        <div className="row">
          <h3 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{p.title}</h3>
          <span style={{ fontFamily: MONO, fontSize: 12.5, color: C.faint }}>{p.year}</span>
        </div>
        <dl style={{ margin: "14px 0 0", fontSize: 14.5, lineHeight: 1.6 }}>
          <dt style={caseLabel}>Problem</dt>
          <dd style={caseBody}>{p.problem}</dd>
          <dt style={caseLabel}>Solution</dt>
          <dd style={caseBody}>{p.solution}</dd>
          {p.results && (
            <>
              <dt style={caseLabel}>Results</dt>
              <dd style={caseBody}>{p.results}</dd>
            </>
          )}
        </dl>
        <p style={{ fontFamily: MONO, fontSize: 12.5, color: C.faint, margin: "12px 0 0" }}>{p.stack}</p>
        {(p.live || p.github) && (
          <p style={{ fontSize: 14.5, margin: "14px 0 0" }}>
            {p.live && <ExtLink href={p.live}>Visit website</ExtLink>}
            {p.live && p.github && <span style={{ color: C.faint, margin: "0 10px" }}>·</span>}
            {p.github && <ExtLink href={p.github}>Source</ExtLink>}
          </p>
        )}
      </div>
    </article>
  );
}

const caseLabel = {
  fontFamily: MONO,
  fontSize: 11.5,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: C.faint,
  margin: "10px 0 2px",
};
const caseBody = { margin: 0, color: C.muted };

function Development() {
  return (
    <Wrap id="dev">
      <SectionTitle>Development</SectionTitle>
      <p style={{ color: C.muted, fontSize: 16, margin: "-16px 0 30px", maxWidth: 620, lineHeight: 1.6 }}>
        Web apps, dashboards, landing pages, and AI projects.
      </p>
      <div
        className="project-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}
      >
        {DATA.projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 70}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </Wrap>
  );
}

// --- why me -----------------------------------------------------------------

function WhyMe() {
  return (
    <Wrap>
      <SectionTitle>Why clients work with me</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px 40px", maxWidth: 820 }}>
        {DATA.whyMe.map(([title, desc], i) => (
          <Reveal key={title} delay={i * 60}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 6px" }}>{title}</h3>
              <p style={{ color: C.muted, fontSize: 14.5, lineHeight: 1.65, margin: 0 }}>{desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Wrap>
  );
}

// --- testimonials (renders only if real ones exist) -------------------------

function Testimonials() {
  if (!DATA.testimonials.length) return null;
  return (
    <Wrap>
      <SectionTitle>What clients say</SectionTitle>
      <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        {DATA.testimonials.map((t) => (
          <figure key={t.name} className="card" style={{ padding: 22, margin: 0 }}>
            <blockquote style={{ margin: 0, fontSize: 15.5, lineHeight: 1.65 }}>{t.quote}</blockquote>
            <figcaption style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16 }}>
              {t.photo && (
                <img src={t.photo} alt={t.name} loading="lazy" style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} />
              )}
              <span style={{ fontSize: 13.5, color: C.muted }}>
                <span style={{ color: C.text, fontWeight: 600 }}>{t.name}</span>, {t.company}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Wrap>
  );
}

// --- process + skills -------------------------------------------------------

function Process() {
  return (
    <Wrap>
      <SectionTitle>How I work</SectionTitle>
      <ol style={{ margin: 0, padding: 0, listStyle: "none", maxWidth: 620 }}>
        {DATA.process.map(([title, desc], i) => (
          <li key={title} style={{ display: "flex", gap: 18, padding: "12px 0", alignItems: "baseline" }}>
            <span style={{ fontFamily: MONO, fontSize: 13, color: C.faint, minWidth: 18 }}>{i + 1}</span>
            <span style={{ fontSize: 15.5, lineHeight: 1.6 }}>
              <span style={{ fontWeight: 600 }}>{title}.</span>{" "}
              <span style={{ color: C.muted }}>{desc}</span>
            </span>
          </li>
        ))}
      </ol>
    </Wrap>
  );
}

function Skills() {
  return (
    <Wrap>
      <SectionTitle>Skills</SectionTitle>
      <div style={{ display: "grid", gap: 14, maxWidth: 640 }}>
        {Object.entries(DATA.skills).map(([group, list]) => (
          <p key={group} style={{ margin: 0, fontSize: 15.5, lineHeight: 1.7 }}>
            <span style={{ fontFamily: MONO, fontSize: 13, color: C.faint, marginRight: 12 }}>{group}</span>
            <span style={{ color: C.muted }}>{list}</span>
          </p>
        ))}
      </div>
    </Wrap>
  );
}

// --- contact ----------------------------------------------------------------

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ kind: "idle", text: "" });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ kind: "error", text: "Fill in all three fields first." });
      return;
    }
    if (!isValidEmail(form.email)) {
      setStatus({ kind: "error", text: "That email address does not look right." });
      return;
    }
    // In Next.js replace this with a POST to /api/contact (Resend or EmailJS)
    // so visitors send without leaving the site.
    const subject = encodeURIComponent(`Project inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(`${form.message.trim()}\n\n${form.name.trim()} (${form.email.trim()})`);
    window.open(`mailto:${DATA.email}?subject=${subject}&body=${body}`);
    setStatus({ kind: "ok", text: "Opening your mail app." });
  };

  return (
    <div style={{ maxWidth: 520 }}>
      <label htmlFor="pf-name" style={visuallyHidden}>Name</label>
      <input id="pf-name" className="field" placeholder="Name" value={form.name} onChange={set("name")} />
      <label htmlFor="pf-email" style={visuallyHidden}>Email</label>
      <input id="pf-email" className="field" style={{ marginTop: 8 }} placeholder="Email" type="email" value={form.email} onChange={set("email")} />
      <label htmlFor="pf-message" style={visuallyHidden}>Message</label>
      <textarea id="pf-message" className="field" style={{ marginTop: 8, minHeight: 90, resize: "vertical" }} placeholder="What are you working on?" value={form.message} onChange={set("message")} />
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 20, flexWrap: "wrap" }}>
        <button className="btn primary" onClick={submit}>Send</button>
        {status.kind !== "idle" && (
          <span role="status" style={{ color: C.muted, fontSize: 14 }}>{status.text}</span>
        )}
      </div>
    </div>
  );
}

const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
};

function Contact() {
  return (
    <Wrap id="contact">
      <SectionTitle>Contact</SectionTitle>
      <p style={{ fontSize: 17, color: C.muted, maxWidth: 560, lineHeight: 1.7, margin: "0 0 10px" }}>
        Tell me what you are working on. If it is an ad, send the product. If it is an app, send the idea.
      </p>
      <p style={{ fontFamily: MONO, fontSize: 12.5, color: C.faint, margin: "0 0 28px" }}>
        {DATA.responseTime}
      </p>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 32 }}>
        {DATA.whatsapp && (
          <a className="btn" href={`https://wa.me/${DATA.whatsapp}`} target="_blank" rel="noopener noreferrer">
            Message on WhatsApp
          </a>
        )}
        {DATA.scheduleUrl && (
          <a className="btn" href={DATA.scheduleUrl} target="_blank" rel="noopener noreferrer">
            Schedule a call
          </a>
        )}
      </div>

      <ContactForm />

      <div style={{ display: "flex", gap: 22, flexWrap: "wrap", margin: "40px 0 0", fontSize: 14.5 }}>
        {DATA.socials.map((s) => (
          <ExtLink key={s.label} href={s.url}>{s.label}</ExtLink>
        ))}
      </div>
    </Wrap>
  );
}

// --- page -------------------------------------------------------------------

export default function App() {
  return (
    <div
      className="pf"
      style={{
        background: C.bg,
        color: C.text,
        minHeight: "100vh",
        fontFamily: "Inter, system-ui, -apple-system, sans-serif",
        WebkitFontSmoothing: "antialiased",
        lineHeight: 1.5,
      }}
    >
      <style>{GLOBAL_CSS}</style>

      <Wrap as="header">
        <div className="row" style={{ padding: "28px 0", fontSize: 14 }}>
          <span style={{ fontFamily: MONO, color: C.muted }}>{DATA.shortName}</span>
          <nav style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            <a className="quiet" href="#creative">Creative</a>
            <a className="quiet" href="#dev">Development</a>
            <a className="quiet" href="#contact">Contact</a>
          </nav>
        </div>
      </Wrap>

      <main>
        <Hero />
        <Stats />
        <CreativeWork />
        <Development />
        <WhyMe />
        <Testimonials />
        <Process />
        <Skills />
        <Contact />
      </main>

      <Wrap as="footer">
        <p style={{ fontFamily: MONO, fontSize: 12.5, color: C.faint, padding: "72px 0 40px", margin: 0 }}>
          © {new Date().getFullYear()} {DATA.name}. Designed and built by me.
        </p>
      </Wrap>
    </div>
  );
}