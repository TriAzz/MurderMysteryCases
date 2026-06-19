// ============================================================
// Home Page — Noir Dossier Design
// Case board: pinned case cards on a dark textured surface
// ============================================================

import { cases } from "@/data/cases";
import { Link } from "wouter";
import { BookOpen, Lock, AlertCircle } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663763393926/UbRcduS4vgDBakWTEqrDZK/hero-bg-Hhh8yqu2spPoxpnVUfAyem.webp";
const CASE_CARD_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663763393926/UbRcduS4vgDBakWTEqrDZK/case-card-bg-RnQbWkitTkw5HFpnTh9xqP.webp";
const LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663763393926/UbRcduS4vgDBakWTEqrDZK/logo-icon-UyXSp3m6YQ6RmWLd9ikhpq.png";

const difficultyColor: Record<string, string> = {
  Novice: "text-emerald-400 border-emerald-400",
  Intermediate: "text-amber-400 border-amber-400",
  Expert: "text-red-400 border-red-400",
};

const statusIcon = (status: string) => {
  if (status === "Open") return <AlertCircle className="w-3.5 h-3.5 text-amber-400" />;
  if (status === "Cold") return <Lock className="w-3.5 h-3.5 text-blue-400" />;
  return <BookOpen className="w-3.5 h-3.5 text-emerald-400" />;
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── Header ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 border-b border-border bg-background/90 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <img src={LOGO} alt="Mystery Cases" className="w-9 h-9 object-contain" />
          <span
            className="text-xl font-bold tracking-wide"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "var(--amber)" }}
          >
            Mystery Cases
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <span className="text-amber-400 font-medium" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            Case Files
          </span>
        </nav>
      </header>

      {/* ── Hero ── */}
      <section className="relative h-[70vh] min-h-[480px] flex flex-col items-start justify-end overflow-hidden pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        {/* Dark gradient overlay — ensures white text is legible over the dark image */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="relative z-10 container pb-14">
          <p
            className="text-xs uppercase tracking-[0.3em] text-amber-400 mb-3 animate-fade-slide"
            style={{ fontFamily: "'Courier Prime', monospace", animationDelay: "0ms" }}
          >
            Classified Dossiers
          </p>
          <h1
            className="text-5xl md:text-7xl font-black leading-none text-foreground mb-4 animate-fade-slide"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", animationDelay: "60ms" }}
          >
            The Case Files
          </h1>
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed animate-fade-slide"
            style={{ fontFamily: "'Lora', Georgia, serif", animationDelay: "120ms" }}
          >
            Every case is a locked room. Every locked room has a key. Select a file and begin your investigation.
          </p>
        </div>
      </section>

      {/* ── Case Board ── */}
      <section className="container py-16">
        <div className="flex items-center justify-between mb-10">
          <h2
            className="text-2xl font-bold text-foreground"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Active Investigations
          </h2>
          <div
            className="text-xs uppercase tracking-widest text-muted-foreground"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            {cases.length} case{cases.length !== 1 ? "s" : ""} on file
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <Link
              key={c.id}
              href={`/case/${c.id}`}
              className="group block no-underline"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <article
                className="relative rounded-sm overflow-hidden border border-border transition-all duration-300 group-hover:border-amber-500/60 group-hover:shadow-[0_0_30px_rgba(201,147,58,0.15)] animate-fade-slide"
                style={{ animationDelay: `${180 + i * 80}ms` }}
              >
                {/* Card background texture */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-300"
                  style={{ backgroundImage: `url(${CASE_CARD_BG})` }}
                />
                <div className="absolute inset-0 bg-card/80" />

                <div className="relative z-10 p-6">
                  {/* Top row: status + difficulty */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      {statusIcon(c.status)}
                      <span
                        className="text-xs uppercase tracking-widest text-muted-foreground"
                        style={{ fontFamily: "'Courier Prime', monospace" }}
                      >
                        {c.status}
                      </span>
                    </div>
                    <span
                      className={`text-xs uppercase tracking-widest border px-2 py-0.5 rounded-sm ${difficultyColor[c.difficulty]}`}
                      style={{ fontFamily: "'Courier Prime', monospace" }}
                    >
                      {c.difficulty}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-2xl font-bold text-foreground mb-1 group-hover:text-amber-400 transition-colors duration-200"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {c.title}
                  </h3>
                  <p
                    className="text-xs text-amber-500/70 italic mb-4"
                    style={{ fontFamily: "'Lora', Georgia, serif" }}
                  >
                    {c.subtitle}
                  </p>

                  {/* Summary */}
                  <p
                    className="text-sm text-muted-foreground leading-relaxed line-clamp-3"
                    style={{ fontFamily: "'Lora', Georgia, serif" }}
                  >
                    {c.summary}
                  </p>

                  {/* CTA */}
                  <div className="mt-6 flex items-center gap-2 text-amber-400 text-sm font-medium group-hover:gap-3 transition-all duration-200">
                    <BookOpen className="w-4 h-4" />
                    <span style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      Open the Case File
                    </span>
                    <span className="ml-auto text-lg leading-none opacity-0 group-hover:opacity-100 transition-opacity duration-200">→</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}

          {/* Coming soon placeholder */}
          <div className="relative rounded-sm overflow-hidden border border-border/40 opacity-50 animate-fade-slide" style={{ animationDelay: "340ms" }}>
            <div className="absolute inset-0 bg-card/60" />
            <div className="relative z-10 p-6 flex flex-col items-center justify-center h-full min-h-[220px] text-center">
              <Lock className="w-8 h-8 text-muted-foreground mb-3" />
              <p
                className="text-lg font-bold text-muted-foreground"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Case Pending
              </p>
              <p
                className="text-xs text-muted-foreground/60 mt-1"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                More cases coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border py-8 mt-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={LOGO} alt="" className="w-5 h-5 opacity-60" />
            <span
              className="text-xs text-muted-foreground"
              style={{ fontFamily: "'Courier Prime', monospace" }}
            >
              Mystery Cases — All cases are fictional.
            </span>
          </div>
          <p
            className="text-xs text-muted-foreground/50"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            The truth is in the details.
          </p>
        </div>
      </footer>
    </div>
  );
}
