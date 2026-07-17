// ============================================================
// CasePage — Noir Dossier Design
// Tabbed courtroom interface: Story, Characters, Testimony, Evidence, Accusation
// ============================================================

import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { cases, type Case } from "@/data/cases";
import { ArrowLeft, BookOpen, Users, MessageSquare, Search, Gavel, CheckCircle2, XCircle, ChevronRight } from "lucide-react";

const LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663763393926/UbRcduS4vgDBakWTEqrDZK/logo-icon-UyXSp3m6YQ6RmWLd9ikhpq.png";

type TabId = "story" | "characters" | "testimony" | "evidence" | "accusation";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "story", label: "Story", icon: <BookOpen className="w-4 h-4" /> },
  { id: "characters", label: "Characters", icon: <Users className="w-4 h-4" /> },
  { id: "testimony", label: "Testimony", icon: <MessageSquare className="w-4 h-4" /> },
  { id: "evidence", label: "Evidence", icon: <Search className="w-4 h-4" /> },
  { id: "accusation", label: "Accusation", icon: <Gavel className="w-4 h-4" /> },
];

// ── Story Tab ──────────────────────────────────────────────
function StoryTab({ story }: { story: string[] }) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <span
          className="stamp text-amber-400 text-xs"
          style={{ fontFamily: "'Courier Prime', monospace" }}
        >
          Court Record
        </span>
      </div>
      <div className="space-y-6">
        {story.map((para, i) => (
          <p
            key={i}
            className="text-base leading-8 text-foreground/90 animate-fade-slide"
            style={{
              fontFamily: "'Lora', Georgia, serif",
              animationDelay: `${i * 40}ms`,
            }}
          >
            {para}
          </p>
        ))}
      </div>
    </div>
  );
}

// ── Characters Tab ─────────────────────────────────────────
function CharactersTab({ characters }: { characters: Case["characters"] }) {
  const [selected, setSelected] = useState(0);
  const char = characters[selected];

  const roleColor: Record<string, string> = {
    Victim: "text-red-400 border-red-400",
    Defendant: "text-orange-400 border-orange-400",
    "Prime Suspect": "text-orange-400 border-orange-400",
    "Witness — Security Guard": "text-blue-400 border-blue-400",
    "Witness — Photojournalist": "text-blue-400 border-blue-400",
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar list */}
      <div className="lg:w-56 flex-shrink-0">
        <p
          className="text-xs uppercase tracking-widest text-muted-foreground mb-4"
          style={{ fontFamily: "'Courier Prime', monospace" }}
        >
          Parties to the Case
        </p>
        <ul className="space-y-1">
          {characters.map((c, i) => (
            <li key={c.name}>
              <button
                onClick={() => setSelected(i)}
                className={`w-full text-left px-4 py-3 rounded-sm border transition-all duration-200 ${
                  selected === i
                    ? "border-amber-500/60 bg-accent text-amber-400"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
                }`}
                style={{ fontFamily: "'Lora', Georgia, serif" }}
              >
                <div className="font-semibold text-sm">{c.name}</div>
                <div className="text-xs opacity-70 mt-0.5">{c.role}</div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Detail panel */}
      <div className="flex-1 border border-border rounded-sm p-6 bg-card animate-fade-slide" key={char.name}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3
              className="text-2xl font-bold text-foreground"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {char.name}
            </h3>
            <span
              className={`text-xs uppercase tracking-widest border px-2 py-0.5 rounded-sm mt-2 inline-block ${roleColor[char.role] ?? "text-muted-foreground border-border"}`}
              style={{ fontFamily: "'Courier Prime', monospace" }}
            >
              {char.role}
            </span>
          </div>
        </div>
        <p
          className="text-sm text-amber-400/80 italic mb-5 leading-relaxed"
          style={{ fontFamily: "'Lora', Georgia, serif" }}
        >
          {char.description}
        </p>
        <div className="border-t border-border pt-5">
          <p
            className="text-sm uppercase tracking-widest text-muted-foreground mb-3"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            Background Notes
          </p>
          <p
            className="text-sm leading-7 text-foreground/85"
            style={{ fontFamily: "'Lora', Georgia, serif" }}
          >
            {char.details}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Testimony Tab ──────────────────────────────────────────
function TestimonyTab({ testimonies }: { testimonies: Case["testimonies"] }) {
  return (
    <div className="max-w-3xl mx-auto space-y-10">
      {testimonies.map((t, i) => (
        <div
          key={t.speaker}
          className="border border-border rounded-sm overflow-hidden animate-fade-slide"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex items-center justify-between px-5 py-3 bg-secondary border-b border-border">
            <div>
              <span
                className="font-bold text-foreground"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {t.speaker}
              </span>
              <span
                className="text-xs text-muted-foreground ml-3"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                {t.role}
              </span>
            </div>
            <span
              className="text-xs uppercase tracking-widest text-amber-400 border border-amber-400/40 px-2 py-0.5 rounded-sm"
              style={{ fontFamily: "'Courier Prime', monospace" }}
            >
              Statement
            </span>
          </div>
          <div className="p-6 bg-card">
            <p
              className="text-sm leading-8 text-foreground/85"
              style={{ fontFamily: "'Courier Prime', monospace" }}
            >
              {t.transcript}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Evidence Tab ───────────────────────────────────────────
function EvidenceTab({ evidence }: { evidence: Case["evidence"] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const item = evidence.find((e) => e.id === selected);

  const tagColor: Record<string, string> = {
    DOCUMENT: "text-blue-400 border-blue-400",
    PHYSICAL: "text-amber-400 border-amber-400",
    FOOTAGE: "text-purple-400 border-purple-400",
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Evidence list */}
      <div className="lg:w-64 flex-shrink-0">
        <p
          className="text-xs uppercase tracking-widest text-muted-foreground mb-4"
          style={{ fontFamily: "'Courier Prime', monospace" }}
        >
          Exhibit List
        </p>
        <ul className="space-y-2">
          {evidence.map((e, i) => (
            <li key={e.id}>
              <button
                onClick={() => setSelected(selected === e.id ? null : e.id)}
                className={`w-full text-left px-4 py-3 rounded-sm border transition-all duration-200 animate-fade-slide ${
                  selected === e.id
                    ? "border-amber-500/60 bg-accent"
                    : "border-border bg-card hover:border-amber-500/30"
                }`}
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-xs uppercase tracking-widest border px-1.5 py-0.5 rounded-sm ${tagColor[e.tag] ?? "text-muted-foreground border-border"}`}
                    style={{ fontFamily: "'Courier Prime', monospace" }}
                  >
                    {e.tag}
                  </span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${selected === e.id ? "rotate-90" : ""}`}
                  />
                </div>
                <div
                  className="text-sm font-semibold text-foreground leading-snug"
                  style={{ fontFamily: "'Lora', Georgia, serif" }}
                >
                  {e.title}
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Detail panel */}
      <div className="flex-1">
        {item ? (
          <div className="border border-border rounded-sm p-6 bg-card animate-fade-slide" key={item.id}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <span
                  className={`text-xs uppercase tracking-widest border px-2 py-0.5 rounded-sm ${tagColor[item.tag] ?? "text-muted-foreground border-border"}`}
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  {item.tag}
                </span>
                <h3
                  className="text-xl font-bold text-foreground mt-2"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.title}
                </h3>
              </div>
            </div>
            <div className="border-t border-border pt-4 mb-5">
              <p
                className="text-xs uppercase tracking-widest text-muted-foreground mb-2"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Description
              </p>
              <p
                className="text-sm leading-7 text-foreground/80"
                style={{ fontFamily: "'Lora', Georgia, serif" }}
              >
                {item.description}
              </p>
            </div>
            {item.image && (
              <div className="mb-5 rounded-sm overflow-hidden border border-border">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover"
                  style={{ maxHeight: '420px' }}
                />
              </div>
            )}
            {item.images && (
              <div className="mb-5 space-y-3">
                {item.images.map((img, idx) => (
                  <div key={idx} className="rounded-sm overflow-hidden border border-border">
                    <img
                      src={img}
                      alt={`${item.title} - Still ${idx + 1}`}
                      className="w-full object-cover"
                      style={{ maxHeight: '420px' }}
                    />
                  </div>
                ))}
              </div>
            )}
            {item.detail && (
              <div className="border border-border rounded-sm p-4 bg-secondary/40">
                <p
                  className="text-xs uppercase tracking-widest text-muted-foreground mb-2"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  Detail
                </p>
                <p
                  className="text-sm leading-7 text-foreground/85"
                  style={{ fontFamily: "'Courier Prime', monospace" }}
                >
                  {item.detail}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="border border-border rounded-sm p-8 bg-card flex flex-col items-center justify-center text-center h-full min-h-[240px]">
            <Search className="w-10 h-10 text-muted-foreground/40 mb-4" />
            <p
              className="text-muted-foreground text-sm"
              style={{ fontFamily: "'Lora', Georgia, serif" }}
            >
              Select an exhibit from the list to review it.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Accusation Tab ─────────────────────────────────────────
function AccusationTab({ accusation, solution }: { accusation: Case["accusation"]; solution: string }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = accusation.every((q) => answers[q.id] !== undefined);

  const score = submitted
    ? accusation.filter((q) => answers[q.id] === q.correctIndex).length
    : 0;

  const allCorrect = score === accusation.length;

  const handleSubmit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <Gavel className="w-5 h-5 text-amber-400" />
          <span
            className="stamp text-amber-400 text-xs"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            Jury Verdict
          </span>
        </div>
        <p
          className="text-sm text-muted-foreground leading-relaxed"
          style={{ fontFamily: "'Lora', Georgia, serif" }}
        >
          You have reviewed the exhibits. Now return your verdict. Answer each question carefully — you will only get one submission.
        </p>
      </div>

      {/* Result banner */}
      {submitted && (
        <div
          className={`mb-8 p-5 rounded-sm border animate-stamp ${
            allCorrect
              ? "border-emerald-500/50 bg-emerald-950/30"
              : "border-red-500/50 bg-red-950/20"
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            {allCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400" />
            )}
            <span
              className={`font-bold text-lg ${allCorrect ? "text-emerald-400" : "text-red-400"}`}
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {allCorrect ? "Case Closed." : `${score} of ${accusation.length} correct.`}
            </span>
          </div>
          <p
            className="text-sm text-muted-foreground"
            style={{ fontFamily: "'Lora', Georgia, serif" }}
          >
            {allCorrect
              ? "Your deductions were correct. The truth was in the details."
              : "Your accusation was incomplete. Review the evidence and try again."}
          </p>
        </div>
      )}

      {/* Questions */}
      <div className="space-y-8">
        {accusation.map((q, qi) => {
          const answered = answers[q.id] !== undefined;
          const isCorrect = submitted && answers[q.id] === q.correctIndex;
          const isWrong = submitted && answered && answers[q.id] !== q.correctIndex;

          return (
            <div
              key={q.id}
              className="border border-border rounded-sm p-6 bg-card animate-fade-slide"
              style={{ animationDelay: `${qi * 80}ms` }}
            >
              <p
                className="text-xs uppercase tracking-widest text-muted-foreground mb-1"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Question {qi + 1}
              </p>
              <h4
                className="text-lg font-bold text-foreground mb-5"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {q.question}
              </h4>

              <div className="space-y-3">
                {q.options.map((opt, oi) => {
                  const isSelected = answers[q.id] === oi;
                  const showCorrect = submitted && oi === q.correctIndex;
                  const showWrong = submitted && isSelected && oi !== q.correctIndex;

                  let borderClass = "border-border hover:border-amber-500/40";
                  let bgClass = "bg-secondary/50";
                  let textClass = "text-foreground/80";

                  if (!submitted && isSelected) {
                    borderClass = "border-amber-500/70";
                    bgClass = "bg-accent";
                    textClass = "text-amber-400";
                  }
                  if (showCorrect) {
                    borderClass = "border-emerald-500/70";
                    bgClass = "bg-emerald-950/30";
                    textClass = "text-emerald-400";
                  }
                  if (showWrong) {
                    borderClass = "border-red-500/50";
                    bgClass = "bg-red-950/20";
                    textClass = "text-red-400";
                  }

                  return (
                    <button
                      key={oi}
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                      className={`w-full text-left px-4 py-3 rounded-sm border transition-all duration-200 flex items-center gap-3 ${borderClass} ${bgClass} ${submitted ? "cursor-default" : "cursor-pointer"}`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full border flex-shrink-0 flex items-center justify-center text-xs font-bold transition-colors duration-200 ${
                          showCorrect
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : showWrong
                            ? "border-red-500 bg-red-500 text-white"
                            : !submitted && isSelected
                            ? "border-amber-500 bg-amber-500 text-background"
                            : "border-border"
                        }`}
                      >
                        {showCorrect ? "✓" : showWrong ? "✗" : String.fromCharCode(65 + oi)}
                      </span>
                      <span
                        className={`text-sm ${textClass}`}
                        style={{ fontFamily: "'Lora', Georgia, serif" }}
                      >
                        {opt}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit / Reset */}
      <div className="mt-8 flex gap-4">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className={`flex items-center gap-2 px-6 py-3 rounded-sm font-bold text-sm transition-all duration-200 ${
              allAnswered
                ? "bg-amber-500 text-background hover:bg-amber-400 active:scale-[0.97]"
                : "bg-secondary text-muted-foreground cursor-not-allowed opacity-50"
            }`}
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            <Gavel className="w-4 h-4" />
            File Accusation
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-3 rounded-sm font-bold text-sm bg-secondary text-foreground hover:bg-secondary/80 active:scale-[0.97] transition-all duration-200"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Try Again
          </button>
        )}
      </div>

      {/* Solution reveal — only shown after correct submission */}
      {submitted && allCorrect && (
        <div className="mt-10 border border-amber-500/30 rounded-sm p-6 bg-accent/30 animate-fade-slide">
          <p
            className="text-xs uppercase tracking-widest text-amber-400 mb-4"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            Case Reconstruction
          </p>
          {solution.split("\n\n").map((para, i) => (
            <p
              key={i}
              className="text-sm leading-7 text-foreground/85 mb-4 last:mb-0"
              style={{ fontFamily: "'Lora', Georgia, serif" }}
            >
              {para}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main CasePage ──────────────────────────────────────────
export default function CasePage() {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<TabId>("story");

  const caseData = cases.find((c) => c.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!caseData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <p
            className="text-2xl font-bold text-foreground mb-4"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Case Not Found
          </p>
          <Link href="/" className="text-amber-400 hover:underline text-sm">
            ← Return to Case Files
          </Link>
        </div>
      </div>
    );
  }

  const difficultyColor: Record<string, string> = {
    Novice: "text-emerald-400 border-emerald-400",
    Intermediate: "text-amber-400 border-amber-400",
    Expert: "text-red-400 border-red-400",
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── Header ── */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 border-b border-border bg-background/90 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-3 no-underline group">
          <img src={LOGO} alt="Mystery Cases" className="w-8 h-8 object-contain" />
          <span
            className="text-base font-bold tracking-wide text-amber-400/80 group-hover:text-amber-400 transition-colors"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Mystery Cases
          </span>
        </Link>
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors no-underline"
          style={{ fontFamily: "'Courier Prime', monospace" }}
        >
          <ArrowLeft className="w-4 h-4" />
          All Cases
        </Link>
      </header>

      {/* ── Case Header ── */}
      <div className="pt-16">
        <div className="border-b border-border bg-card/50">
          <div className="container py-8">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span
                className={`text-xs uppercase tracking-widest border px-2 py-0.5 rounded-sm ${difficultyColor[caseData.difficulty]}`}
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                {caseData.difficulty}
              </span>
              <span
                className="text-xs uppercase tracking-widest text-muted-foreground"
                style={{ fontFamily: "'Courier Prime', monospace" }}
              >
                Case #{caseData.id}
              </span>
            </div>
            <h1
              className="text-4xl md:text-5xl font-black text-foreground mb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {caseData.title}
            </h1>
            <p
              className="text-base text-amber-400/80 italic"
              style={{ fontFamily: "'Lora', Georgia, serif" }}
            >
              {caseData.subtitle}
            </p>
          </div>
        </div>

        {/* ── Tab Bar ── */}
        <div className="border-b border-border bg-background sticky top-[57px] z-40">
          <div className="container">
            <div className="flex overflow-x-auto">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap transition-all duration-200 border-b-2 -mb-px ${
                    activeTab === tab.id
                      ? "border-amber-500 text-amber-400"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  }`}
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tab Content ── */}
        <div className="container py-10">
          {activeTab === "story" && <StoryTab story={caseData.story} />}
          {activeTab === "characters" && <CharactersTab characters={caseData.characters} />}
          {activeTab === "testimony" && <TestimonyTab testimonies={caseData.testimonies} />}
          {activeTab === "evidence" && <EvidenceTab evidence={caseData.evidence} />}
          {activeTab === "accusation" && (
            <AccusationTab accusation={caseData.accusation} solution={caseData.solution} />
          )}
        </div>
      </div>

      {/* ── Footer ── */}
      <footer className="border-t border-border py-6 mt-8">
        <div className="container">
          <p
            className="text-xs text-muted-foreground/50 text-center"
            style={{ fontFamily: "'Courier Prime', monospace" }}
          >
            All cases are fictional. The truth is in the details.
          </p>
        </div>
      </footer>
    </div>
  );
}
