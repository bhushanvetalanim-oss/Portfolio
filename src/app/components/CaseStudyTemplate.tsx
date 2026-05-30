import { useEffect } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudySection {
  type:
    | "intro"          // Full-width text intro after hero
    | "image-full"     // Full-width image
    | "image-left"     // Image left, text right
    | "image-right"    // Text left, image right
    | "image-pair"     // Two images side by side
    | "text"           // Centered narrative text block
    | "pull-quote"     // Large editorial pull quote
    | "stats"          // Metric/stats row
    | "process";       // Numbered process steps
  heading?: string;
  body?: string;
  image?: string;
  imageAlt?: string;
  image2?: string;
  image2Alt?: string;
  quote?: string;
  attribution?: string;
  stats?: CaseStudyStat[];
  steps?: { number: string; title: string; description: string }[];
}

export interface CaseStudyData {
  title: string;
  titleAccent: string;           // coloured last word(s)
  subtitle: string;
  tags: string[];
  overview: string;
  sections: CaseStudySection[];
  nextProject?: { label: string; to: string };
}

// ─── Fade-in wrapper ──────────────────────────────────────────────────────────

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Section renderers ────────────────────────────────────────────────────────

function SectionIntro({ s }: { s: CaseStudySection }) {
  return (
    <Reveal>
      <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        {s.heading && (
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#F97316", marginBottom: "1rem" }}>
            {s.heading}
          </p>
        )}
        {s.body && (
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "clamp(1.05rem, 2vw, 1.3rem)", color: "#E4E4E7", lineHeight: 1.8 }}>
            {s.body}
          </p>
        )}
      </div>
    </Reveal>
  );
}

function SectionImageFull({ s }: { s: CaseStudySection }) {
  return (
    <Reveal>
      <div style={{ overflow: "hidden", borderRadius: 8, boxShadow: "0 32px 64px -16px rgba(0,0,0,0.7)" }}>
        <img
          src={s.image}
          alt={s.imageAlt ?? "Case study image"}
          style={{ width: "100%", height: "auto", display: "block" }}
          loading="lazy"
        />
      </div>
      {s.heading && (
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", color: "#52525B", textAlign: "center", marginTop: "1rem", letterSpacing: "0.05em" }}>
          {s.heading}
        </p>
      )}
    </Reveal>
  );
}

function SectionImageLeft({ s }: { s: CaseStudySection }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
      <Reveal>
        <div style={{ overflow: "hidden", borderRadius: 8, boxShadow: "0 24px 48px -12px rgba(0,0,0,0.6)" }}>
          <img src={s.image} alt={s.imageAlt ?? ""} style={{ width: "100%", height: "auto", display: "block" }} loading="lazy" />
        </div>
      </Reveal>
      <Reveal delay={0.15}>
        <div>
          {s.heading && (
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#F97316", marginBottom: "1rem" }}>
              {s.heading}
            </p>
          )}
          {s.body && (
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "#E4E4E7", lineHeight: 1.8 }}>
              {s.body}
            </p>
          )}
        </div>
      </Reveal>
    </div>
  );
}

function SectionImageRight({ s }: { s: CaseStudySection }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
      <Reveal delay={0.15}>
        <div>
          {s.heading && (
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#F97316", marginBottom: "1rem" }}>
              {s.heading}
            </p>
          )}
          {s.body && (
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "#E4E4E7", lineHeight: 1.8 }}>
              {s.body}
            </p>
          )}
        </div>
      </Reveal>
      <Reveal>
        <div style={{ overflow: "hidden", borderRadius: 8, boxShadow: "0 24px 48px -12px rgba(0,0,0,0.6)" }}>
          <img src={s.image} alt={s.imageAlt ?? ""} style={{ width: "100%", height: "auto", display: "block" }} loading="lazy" />
        </div>
      </Reveal>
    </div>
  );
}

function SectionImagePair({ s }: { s: CaseStudySection }) {
  return (
    <div>
      {s.heading && (
        <Reveal>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#F97316", marginBottom: "2rem", textAlign: "center" }}>
            {s.heading}
          </p>
        </Reveal>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        <Reveal>
          <div style={{ overflow: "hidden", borderRadius: 8, boxShadow: "0 24px 48px -12px rgba(0,0,0,0.6)" }}>
            <img src={s.image} alt={s.imageAlt ?? ""} style={{ width: "100%", height: "auto", display: "block" }} loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <div style={{ overflow: "hidden", borderRadius: 8, boxShadow: "0 24px 48px -12px rgba(0,0,0,0.6)" }}>
            <img src={s.image2} alt={s.image2Alt ?? ""} style={{ width: "100%", height: "auto", display: "block" }} loading="lazy" />
          </div>
        </Reveal>
      </div>
      {s.body && (
        <Reveal delay={0.2}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#71717A", textAlign: "center", marginTop: "1.5rem", lineHeight: 1.6 }}>
            {s.body}
          </p>
        </Reveal>
      )}
    </div>
  );
}

function SectionText({ s }: { s: CaseStudySection }) {
  return (
    <Reveal>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {s.heading && (
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#F97316", marginBottom: "1rem" }}>
            {s.heading}
          </p>
        )}
        {s.body && (
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", color: "#E4E4E7", lineHeight: 1.85 }}>
            {s.body}
          </p>
        )}
      </div>
    </Reveal>
  );
}

function SectionPullQuote({ s }: { s: CaseStudySection }) {
  return (
    <Reveal>
      <div style={{ borderLeft: "3px solid #F97316", paddingLeft: "2.5rem", maxWidth: 760, margin: "0 auto" }}>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.3rem, 3vw, 2rem)", fontWeight: 600, color: "#FFFFFF", lineHeight: 1.4, marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>
          "{s.quote}"
        </p>
        {s.attribution && (
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#71717A", fontStyle: "italic" }}>
            — {s.attribution}
          </p>
        )}
      </div>
    </Reveal>
  );
}

function SectionStats({ s }: { s: CaseStudySection }) {
  return (
    <Reveal>
      <div style={{ backgroundColor: "#111111", border: "1px solid #262626", padding: "3rem", borderRadius: 8 }}>
        {s.heading && (
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#F97316", marginBottom: "2.5rem", textAlign: "center" }}>
            {s.heading}
          </p>
        )}
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${s.stats?.length ?? 1}, 1fr)`, gap: "2rem", textAlign: "center" }}>
          {s.stats?.map((stat, i) => (
            <div key={i} style={{ borderRight: i < (s.stats?.length ?? 0) - 1 ? "1px solid #262626" : "none", paddingRight: i < (s.stats?.length ?? 0) - 1 ? "2rem" : 0 }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 700, color: "#FFFFFF", lineHeight: 1, marginBottom: "0.5rem", letterSpacing: "-0.03em" }}>
                {stat.value}
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#71717A", lineHeight: 1.5 }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function SectionProcess({ s }: { s: CaseStudySection }) {
  return (
    <div>
      {s.heading && (
        <Reveal>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#F97316", marginBottom: "2.5rem" }}>
            {s.heading}
          </p>
        </Reveal>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
        {s.steps?.map((step, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div style={{ borderTop: "2px solid #262626", paddingTop: "1.5rem" }}>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "2.5rem", fontWeight: 700, color: "rgba(249,115,22,0.12)", lineHeight: 1, marginBottom: "0.75rem" }}>
                {step.number}
              </p>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "1rem", fontWeight: 600, color: "#FFFFFF", marginBottom: "0.5rem" }}>
                {step.title}
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.875rem", color: "#71717A", lineHeight: 1.65 }}>
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

// ─── Main template ────────────────────────────────────────────────────────────

export function CaseStudyTemplate({ data }: { data: CaseStudyData }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  function renderSection(s: CaseStudySection, i: number) {
    switch (s.type) {
      case "intro":       return <SectionIntro key={i} s={s} />;
      case "image-full":  return <SectionImageFull key={i} s={s} />;
      case "image-left":  return <SectionImageLeft key={i} s={s} />;
      case "image-right": return <SectionImageRight key={i} s={s} />;
      case "image-pair":  return <SectionImagePair key={i} s={s} />;
      case "text":        return <SectionText key={i} s={s} />;
      case "pull-quote":  return <SectionPullQuote key={i} s={s} />;
      case "stats":       return <SectionStats key={i} s={s} />;
      case "process":     return <SectionProcess key={i} s={s} />;
      default:            return null;
    }
  }

  return (
    <div style={{ backgroundColor: "#0A0A0A", color: "#FFFFFF", minHeight: "100vh" }}>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section style={{ paddingTop: 120, paddingBottom: "4rem", paddingLeft: "2rem", paddingRight: "2rem", borderBottom: "1px solid #1A1A1A" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>

            <Link
              to="/portfolio"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "#52525B", textDecoration: "none", fontFamily: "'Inter', sans-serif", fontSize: "0.8125rem", fontWeight: 500, marginBottom: "3rem", letterSpacing: "0.05em" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#F97316")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#52525B")}
            >
              <ArrowLeft size={14} /> Back to Portfolio
            </Link>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }}>
              {data.tags.map((tag) => (
                <span key={tag} style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.6875rem", fontWeight: 600, color: "#F97316", letterSpacing: "0.12em", textTransform: "uppercase", padding: "0.3rem 0.75rem", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 2 }}>
                  {tag}
                </span>
              ))}
            </div>

            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2.5rem, 6vw, 5.5rem)", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: "1.75rem" }}>
              {data.title} <span style={{ color: "#F97316" }}>{data.titleAccent}</span>
            </h1>

            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.15rem", color: "#71717A", maxWidth: 640, lineHeight: 1.7 }}>
              {data.overview}
            </p>

          </motion.div>
        </div>
      </section>

      {/* ── Body sections ────────────────────────────────────── */}
      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
        {data.sections.map((section, i) => (
          <section
            key={i}
            style={{
              paddingTop: "6rem",
              paddingBottom: "6rem",
              borderBottom: i < data.sections.length - 1 ? "1px solid #1A1A1A" : "none",
            }}
          >
            {renderSection(section, i)}
          </section>
        ))}
      </main>

      {/* ── Next project ─────────────────────────────────────── */}
      {data.nextProject && (
        <section style={{ borderTop: "1px solid #1A1A1A", padding: "6rem 2rem", textAlign: "center", backgroundColor: "#0D0D0D" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#52525B", marginBottom: "1.25rem" }}>
            Next Case Study
          </p>
          <Link to={data.nextProject.to} style={{ textDecoration: "none" }}>
            <motion.h2
              whileHover={{ x: 8 }}
              transition={{ duration: 0.2 }}
              style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.5rem, 4vw, 3.5rem)", fontWeight: 700, color: "#FFFFFF", display: "inline-flex", alignItems: "center", gap: "1rem", letterSpacing: "-0.02em" }}
            >
              {data.nextProject.label}
              <ArrowRight size={36} color="#F97316" />
            </motion.h2>
          </Link>
        </section>
      )}
    </div>
  );
}
