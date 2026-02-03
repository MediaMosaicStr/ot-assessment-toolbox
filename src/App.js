import { useState, useMemo } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const ASSESSMENTS = [
  {
    id: "barthel",
    name: "Barthel Index",
    category: "ADL",
    description: "Activities of Daily Living scoring tool (0–100)",
    maxScore: 100,
    scoringNote: "100 = fully independent | 0 = fully dependent",
    items: [
      {
        label: "Feeding",
        options: [
          { label: "Independent", value: 10 },
          { label: "Needs help cutting, spreading, etc. or modified diet", value: 5 },
          { label: "Unable", value: 0 },
        ],
      },
      {
        label: "Bathing",
        options: [
          { label: "Independent (or in shower)", value: 5 },
          { label: "Dependent", value: 0 },
        ],
      },
      {
        label: "Grooming",
        options: [
          { label: "Independent (face, hair, teeth, shaving — implements provided)", value: 5 },
          { label: "Needs help with personal care", value: 0 },
        ],
      },
      {
        label: "Dressing",
        options: [
          { label: "Independent (including buttons, zips, laces)", value: 10 },
          { label: "Needs help but can do about half unaided", value: 5 },
          { label: "Dependent", value: 0 },
        ],
      },
      {
        label: "Bowels",
        options: [
          { label: "Continent", value: 10 },
          { label: "Occasional accident", value: 5 },
          { label: "Incontinent (or needs enemas)", value: 0 },
        ],
      },
      {
        label: "Bladder",
        options: [
          { label: "Continent", value: 10 },
          { label: "Occasional accident", value: 5 },
          { label: "Incontinent or catheterized and unable to manage alone", value: 0 },
        ],
      },
      {
        label: "Toilet Use",
        options: [
          { label: "Independent (on/off, dressing, wiping)", value: 10 },
          { label: "Needs some help but can do something alone", value: 5 },
          { label: "Dependent", value: 0 },
        ],
      },
      {
        label: "Transfers (Bed to Chair)",
        options: [
          { label: "Independent", value: 15 },
          { label: "Minor help (verbal or physical)", value: 10 },
          { label: "Major help (1–2 people, physical) — can sit", value: 5 },
          { label: "Unable — no sitting balance", value: 0 },
        ],
      },
      {
        label: "Mobility (Level Surfaces)",
        options: [
          { label: "Independent > 50 yards (may use aid, e.g. stick)", value: 15 },
          { label: "Walks with help of one person > 50 yards", value: 10 },
          { label: "Wheelchair independent, including corners > 50 yards", value: 5 },
          { label: "Immobile or < 50 yards", value: 0 },
        ],
      },
      {
        label: "Stairs",
        options: [
          { label: "Independent", value: 10 },
          { label: "Needs help (verbal, physical, or carrying aid)", value: 5 },
          { label: "Unable", value: 0 },
        ],
      },
    ],
  },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function getScoreLabel(score, max) {
  if (score === 100) return { label: "Total Independence", color: "#22c55e" };
  if (score >= 91) return { label: "Slight Dependence", color: "#84cc16" };
  if (score >= 61) return { label: "Moderate Dependence", color: "#eab308" };
  if (score >= 21) return { label: "Severe Dependence", color: "#f97316" };
  return { label: "Total Dependence", color: "#ef4444" };
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function Header() {
  return (
    <header
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        padding: "28px 24px 22px",
        borderBottom: "1px solid rgba(99,102,241,0.25)",
      }}
    >
      <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", alignItems: "center", gap: 14 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            boxShadow: "0 4px 14px rgba(99,102,241,0.4)",
          }}
        >
          🩺
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#f1f5f9", fontFamily: "'Georgia', serif", letterSpacing: "-0.3px" }}>
            OT Assessment Toolbox
          </h1>
          <p style={{ margin: "2px 0 0", fontSize: 12, color: "#94a3b8", fontFamily: "system-ui, sans-serif" }}>
            Quick clinical scoring — no patient data stored
          </p>
        </div>
      </div>
    </header>
  );
}

function Disclaimer() {
  return (
    <div
      style={{
        maxWidth: 680,
        margin: "16px auto 0",
        padding: "10px 16px",
        borderRadius: 8,
        background: "#fefce8",
        border: "1px solid #fde047",
        fontSize: 11.5,
        color: "#713f12",
        fontFamily: "system-ui, sans-serif",
        lineHeight: 1.5,
      }}
    >
      ⚠️ <strong>Disclaimer:</strong> This tool is for <em>scoring reference only</em> and does not store any patient information. It is not a substitute for professional clinical judgment. Always verify scores using your organization's approved assessment protocols.
    </div>
  );
}

function SearchBar({ query, onChange }) {
  return (
    <div style={{ maxWidth: 680, margin: "20px auto 0", padding: "0 0" }}>
      <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 6, fontFamily: "system-ui, sans-serif", textTransform: "uppercase", letterSpacing: "0.6px" }}>
        Select Assessment
      </label>
      <div style={{ position: "relative" }}>
        <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 18, pointerEvents: "none" }}>🔍</span>
        <input
          type="text"
          placeholder="Search assessments (e.g. Barthel Index)…"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "13px 16px 13px 42px",
            borderRadius: 10,
            border: "2px solid #e2e8f0",
            fontSize: 15,
            fontFamily: "system-ui, sans-serif",
            outline: "none",
            background: "#fff",
            color: "#1e293b",
            transition: "border-color 0.2s",
            boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
          onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
        />
      </div>
    </div>
  );
}

function AssessmentList({ assessments, onSelect }) {
  return (
    <div style={{ maxWidth: 680, margin: "12px auto 0", display: "flex", flexDirection: "column", gap: 8 }}>
      {assessments.map((a) => (
        <button
          key={a.id}
          onClick={() => onSelect(a)}
          style={{
            textAlign: "left",
            background: "#fff",
            border: "2px solid #e2e8f0",
            borderRadius: 10,
            padding: "14px 18px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 14,
            transition: "all 0.15s",
            boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#6366f1";
            e.currentTarget.style.background = "#f8f7ff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "#e2e8f0";
            e.currentTarget.style.background = "#fff";
          }}
        >
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "linear-gradient(135deg, #eef2ff, #e0e7ff)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              flexShrink: 0,
            }}
          >
            📋
          </span>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: "#1e293b", fontFamily: "system-ui, sans-serif" }}>{a.name}</div>
            <div style={{ fontSize: 12.5, color: "#64748b", marginTop: 2 }}>{a.description}</div>
          </div>
          <span style={{ marginLeft: "auto", color: "#6366f1", fontSize: 20 }}>›</span>
        </button>
      ))}
      {assessments.length === 0 && (
        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: 14, padding: "24px 0", fontFamily: "system-ui, sans-serif" }}>
          No assessments match your search.
        </p>
      )}
    </div>
  );
}

function AssessmentForm({ assessment, onBack }) {
  const [answers, setAnswers] = useState({});       // { itemIndex: pointValue }
  const [selectedOi, setSelectedOi] = useState({}); // { itemIndex: optionIndex }
  const total = assessment.items.length;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === total;

  const score = useMemo(() => {
    return Object.values(answers).reduce((sum, v) => sum + v, 0);
  }, [answers]);

  const scoreInfo = getScoreLabel(score, assessment.maxScore);
  const progress = (answeredCount / total) * 100;

  const handleSelect = (idx, value) => {
    setAnswers((prev) => ({ ...prev, [idx]: value }));
  };

  const handleReset = () => { setAnswers({}); setSelectedOi({}); };

  return (
    <div style={{ maxWidth: 680, margin: "20px auto 0" }}>
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          background: "none",
          border: "none",
          color: "#6366f1",
          fontSize: 14,
          fontWeight: 600,
          cursor: "pointer",
          padding: "0 0 12px",
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        ← Back to Assessments
      </button>

      {/* Header card */}
      <div
        style={{
          background: "linear-gradient(135deg, #1e1b4b, #312e81)",
          borderRadius: 14,
          padding: "18px 20px",
          marginBottom: 16,
          boxShadow: "0 4px 16px rgba(30,27,75,0.35)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h2 style={{ margin: 0, color: "#fff", fontSize: 19, fontFamily: "'Georgia', serif" }}>{assessment.name}</h2>
            <p style={{ margin: "4px 0 0", color: "#a5b4fc", fontSize: 12.5, fontFamily: "system-ui, sans-serif" }}>{assessment.scoringNote}</p>
          </div>
          <span style={{ background: "rgba(165,180,252,0.15)", color: "#a5b4fc", fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 20, fontFamily: "system-ui, sans-serif" }}>
            {answeredCount}/{total} done
          </span>
        </div>
        {/* Progress bar */}
        <div style={{ marginTop: 14, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.15)", overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              borderRadius: 3,
              background: "linear-gradient(90deg, #818cf8, #a78bfa)",
              transition: "width 0.35s ease",
            }}
          />
        </div>
      </div>

      {/* Items */}
      {assessment.items.map((item, idx) => {
        const isAnswered = answers[idx] !== undefined;
        return (
          <div
            key={idx}
            style={{
              background: "#fff",
              border: `2px solid ${isAnswered ? "#6366f1" : "#e2e8f0"}`,
              borderRadius: 10,
              padding: "14px 16px",
              marginBottom: 10,
              boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              transition: "border-color 0.2s",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: "#1e293b", fontFamily: "system-ui, sans-serif" }}>
                {idx + 1}. {item.label}
              </span>
              {isAnswered && <span style={{ fontSize: 11, fontWeight: 600, color: "#6366f1", background: "#eef2ff", padding: "2px 8px", borderRadius: 12 }}>+{answers[idx]} pts</span>}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {item.options.map((opt, oi) => {
                const isThisOne = selectedOi[idx] === oi;
                return (
                  <button
                    key={oi}
                    onClick={() => {
                      setAnswers((prev) => ({ ...prev, [idx]: opt.value }));
                      setSelectedOi((prev) => ({ ...prev, [idx]: oi }));
                    }}
                    style={{
                      textAlign: "left",
                      background: isThisOne ? "#eef2ff" : "#f8fafc",
                      border: `1.5px solid ${isThisOne ? "#6366f1" : "#e2e8f0"}`,
                      borderRadius: 8,
                      padding: "9px 12px",
                      cursor: "pointer",
                      fontSize: 13.5,
                      color: isThisOne ? "#4338ca" : "#475569",
                      fontFamily: "system-ui, sans-serif",
                      fontWeight: isThisOne ? 600 : 400,
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => { if (!isThisOne) { e.currentTarget.style.background = "#f1f5f9"; } }}
                    onMouseLeave={(e) => { if (!isThisOne) { e.currentTarget.style.background = "#f8fafc"; } }}
                  >
                    <span
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: 9,
                        border: `2px solid ${isThisOne ? "#6366f1" : "#cbd5e1"}`,
                        background: isThisOne ? "#6366f1" : "transparent",
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {isThisOne && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
                    </span>
                    <span style={{ flex: 1 }}>{opt.label}</span>
                    <span style={{ fontSize: 11.5, color: "#94a3b8", fontWeight: 600 }}>{opt.value} pts</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Score Card */}
      <div
        style={{
          marginTop: 20,
          borderRadius: 14,
          border: `2px solid ${allAnswered ? scoreInfo.color : "#e2e8f0"}`,
          background: allAnswered ? `${scoreInfo.color}12` : "#f8fafc",
          padding: "20px",
          textAlign: "center",
          transition: "all 0.3s",
        }}
      >
        <p style={{ margin: "0 0 4px", fontSize: 13, color: "#64748b", fontFamily: "system-ui, sans-serif", textTransform: "uppercase", letterSpacing: "0.8px", fontWeight: 600 }}>
          {allAnswered ? "Final Score" : "Running Score"}
        </p>
        <div style={{ fontSize: 52, fontWeight: 800, color: allAnswered ? scoreInfo.color : "#1e293b", fontFamily: "'Georgia', serif", lineHeight: 1.1 }}>
          {score}
          <span style={{ fontSize: 22, fontWeight: 400, color: "#94a3b8" }}> / {assessment.maxScore}</span>
        </div>
        {allAnswered && (
          <div style={{ marginTop: 8, fontSize: 15, fontWeight: 700, color: scoreInfo.color, fontFamily: "system-ui, sans-serif" }}>
            {scoreInfo.label}
          </div>
        )}
        {!allAnswered && (
          <div style={{ marginTop: 6, fontSize: 13, color: "#94a3b8", fontFamily: "system-ui, sans-serif" }}>
            Answer all {total} items to see final classification
          </div>
        )}
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: 10, marginTop: 16, marginBottom: 32 }}>
        <button
          onClick={handleReset}
          style={{
            flex: 1,
            padding: "13px",
            borderRadius: 10,
            border: "2px solid #e2e8f0",
            background: "#fff",
            color: "#64748b",
            fontWeight: 600,
            fontSize: 14,
            cursor: "pointer",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          🔄 Reset
        </button>
        {allAnswered && (
          <button
            onClick={() => {
              const lines = assessment.items.map((item, i) => {
                const chosenLabel = selectedOi[i] !== undefined ? item.options[selectedOi[i]]?.label : "—";
                return `${item.label}: ${chosenLabel} (+${answers[i]} pts)`;
              });
              const text = `${assessment.name} Results\n${"-".repeat(30)}\n${lines.join("\n")}\n${"-".repeat(30)}\nTotal Score: ${score} / ${assessment.maxScore}\nClassification: ${scoreInfo.label}`;
              navigator.clipboard.writeText(text).then(() => alert("Score copied to clipboard!"));
            }}
            style={{
              flex: 1,
              padding: "13px",
              borderRadius: 10,
              border: "none",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
              fontFamily: "system-ui, sans-serif",
              boxShadow: "0 4px 12px rgba(99,102,241,0.4)",
            }}
          >
            📋 Copy Score
          </button>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [query, setQuery] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return ASSESSMENTS.filter(
      (a) => a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", fontFamily: "system-ui, sans-serif" }}>
      <Header />
      <Disclaimer />
      {selectedAssessment ? (
        <AssessmentForm assessment={selectedAssessment} onBack={() => setSelectedAssessment(null)} />
      ) : (
        <>
          <SearchBar query={query} onChange={setQuery} />
          <AssessmentList assessments={filtered} onSelect={setSelectedAssessment} />
          {/* Footer hint */}
          <p style={{ textAlign: "center", color: "#cbd5e1", fontSize: 12, marginTop: 32, fontFamily: "system-ui, sans-serif" }}>
            More assessments coming soon · © 2026 OT Assessment Toolbox
          </p>
        </>
      )}
    </div>
  );
}
