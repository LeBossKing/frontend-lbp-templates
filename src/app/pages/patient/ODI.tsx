import { useState } from "react";
import { Check, ChevronLeft, ChevronRight, ClipboardList } from "lucide-react";
import { useApp } from "../../context/AppContext";

interface ODIQuestion {
  id: number;
  title: string;
  options: string[];
}

const questions: ODIQuestion[] = [
  {
    id: 0,
    title: "Intensité de la douleur",
    options: [
      "Aucune douleur en ce moment.",
      "La douleur est très légère en ce moment.",
      "La douleur est modérée en ce moment.",
      "La douleur est assez sévère en ce moment.",
      "La douleur est très sévère en ce moment.",
      "La douleur est la pire que l'on puisse imaginer en ce moment.",
    ],
  },
  {
    id: 1,
    title: "Soins personnels (se laver, s'habiller, etc.)",
    options: [
      "Je peux m'occuper de moi-même normalement sans que cela provoque de douleur supplémentaire.",
      "Je peux m'occuper de moi-même normalement mais cela est très douloureux.",
      "Cela est douloureux et je suis lent(e) et soigneux(se).",
      "J'ai besoin d'aide mais j'assure la plupart de mes soins personnels.",
      "J'ai besoin d'aide tous les jours pour la plupart des aspects de mes soins personnels.",
      "Je ne m'habille pas, je me lave avec difficulté et reste au lit.",
    ],
  },
  {
    id: 2,
    title: "Soulever des charges",
    options: [
      "Je peux soulever de lourdes charges sans douleur supplémentaire.",
      "Je peux soulever de lourdes charges mais cela provoque une douleur supplémentaire.",
      "La douleur m'empêche de soulever de lourdes charges, mais je peux si elles sont bien positionnées.",
      "La douleur m'empêche de soulever de lourdes charges mais je peux soulever des charges légères à modérées.",
      "Je peux soulever des charges très légères.",
      "Je ne peux rien soulever ni porter.",
    ],
  },
  {
    id: 3,
    title: "Marche",
    options: [
      "La douleur ne m'empêche pas de marcher quelle que soit la distance.",
      "La douleur m'empêche de marcher plus de 1 kilomètre.",
      "La douleur m'empêche de marcher plus de 500 mètres.",
      "La douleur m'empêche de marcher plus de 100 mètres.",
      "Je peux seulement marcher avec une canne ou des béquilles.",
      "Je suis au lit la majeure partie du temps et dois me traîner pour aller aux toilettes.",
    ],
  },
  {
    id: 4,
    title: "Position assise",
    options: [
      "Je peux m'asseoir dans n'importe quelle chaise aussi longtemps que je le souhaite.",
      "Je peux m'asseoir dans ma chaise préférée aussi longtemps que je le souhaite.",
      "La douleur m'empêche de m'asseoir plus d'une heure.",
      "La douleur m'empêche de m'asseoir plus d'une demi-heure.",
      "La douleur m'empêche de m'asseoir plus de dix minutes.",
      "La douleur m'empêche de m'asseoir du tout.",
    ],
  },
  {
    id: 5,
    title: "Position debout",
    options: [
      "Je peux rester debout aussi longtemps que je le souhaite sans douleur supplémentaire.",
      "Je peux rester debout aussi longtemps que je le souhaite mais cela provoque une douleur supplémentaire.",
      "La douleur m'empêche de rester debout plus d'une heure.",
      "La douleur m'empêche de rester debout plus d'une demi-heure.",
      "La douleur m'empêche de rester debout plus de 10 minutes.",
      "La douleur m'empêche de rester debout du tout.",
    ],
  },
  {
    id: 6,
    title: "Sommeil",
    options: [
      "Mon sommeil n'est jamais perturbé par la douleur.",
      "Mon sommeil est perturbé légèrement par la douleur (moins d'une heure d'insomnie).",
      "En raison de la douleur, mon sommeil est perturbé (1 à 2 heures d'insomnie).",
      "En raison de la douleur, mon sommeil est fortement perturbé (2 à 3 heures d'insomnie).",
      "En raison de la douleur, mon sommeil est très fortement perturbé (3 à 5 heures d'insomnie).",
      "La douleur perturbe totalement mon sommeil (moins de 5 heures de sommeil par nuit).",
    ],
  },
  {
    id: 7,
    title: "Vie sexuelle (si applicable)",
    options: [
      "Ma vie sexuelle est normale et ne provoque pas de douleur supplémentaire.",
      "Ma vie sexuelle est normale mais provoque quelques douleurs supplémentaires.",
      "Ma vie sexuelle est presque normale mais est très douloureuse.",
      "Ma vie sexuelle est fortement limitée par la douleur.",
      "Ma vie sexuelle est presque inexistante à cause de la douleur.",
      "La douleur empêche toute vie sexuelle.",
    ],
  },
  {
    id: 8,
    title: "Vie sociale",
    options: [
      "Ma vie sociale est normale et ne provoque pas de douleur supplémentaire.",
      "Ma vie sociale est normale mais augmente le degré de ma douleur.",
      "La douleur n'a pas d'effet significatif sur ma vie sociale hormis la limitation de mes activités les plus vives.",
      "La douleur a restreint ma vie sociale et je ne sors plus aussi souvent.",
      "La douleur a restreint ma vie sociale à la maison.",
      "Je n'ai pas de vie sociale à cause de la douleur.",
    ],
  },
  {
    id: 9,
    title: "Voyages",
    options: [
      "Je peux voyager n'importe où sans douleur.",
      "Je peux voyager n'importe où mais cela provoque une douleur supplémentaire.",
      "La douleur est sévère mais je gère les trajets de plus de deux heures.",
      "La douleur me restreint aux trajets de moins d'une heure.",
      "La douleur me restreint aux trajets courts nécessaires de moins de 30 minutes.",
      "La douleur m'empêche tout voyage sauf pour recevoir des soins.",
    ],
  },
];

function getScoreCategory(pct: number) {
  if (pct < 20) return { label: "Incapacité minimale", color: "#166534", bg: "#DCFCE7" };
  if (pct < 40) return { label: "Incapacité modérée", color: "#B45309", bg: "#FEF3C7" };
  if (pct < 60) return { label: "Incapacité sévère", color: "#B91C1C", bg: "#FEE2E2" };
  if (pct < 80) return { label: "Incapacité très sévère", color: "#B91C1C", bg: "#FEE2E2" };
  return { label: "Incapacité maximale (alitement)", color: "#B91C1C", bg: "#FEE2E2" };
}

export function ODI() {
  const { patient, addODIEntry } = useApp();
  const [step, setStep] = useState<"intro" | "questions" | "result">("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(10).fill(-1));
  const [result, setResult] = useState<{ score: number; pct: number } | null>(null);
  const [saving, setSaving] = useState(false);

  const allAnswered = answers.every((a) => a >= 0);
  const progress = answers.filter((a) => a >= 0).length;

  const handleAnswer = (val: number) => {
    const updated = [...answers];
    updated[currentQ] = val;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (currentQ < 9) setCurrentQ(currentQ + 1);
  };

  const handlePrev = () => {
    if (currentQ > 0) setCurrentQ(currentQ - 1);
  };

  const handleSubmit = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 900));
    const score = answers.reduce((a, b) => a + b, 0);
    const pct = Math.round((score / 50) * 100);
    addODIEntry(answers);
    setResult({ score, pct });
    setSaving(false);
    setStep("result");
  };

  const handleReset = () => {
    setStep("intro");
    setCurrentQ(0);
    setAnswers(Array(10).fill(-1));
    setResult(null);
  };

  if (step === "intro") {
    return (
      <div className="px-4 py-5">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px", marginBottom: 8 }}>
          Questionnaire ODI
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginBottom: 24 }}>
          L'Oswestry Disability Index évalue l'impact de votre lombalgie sur votre vie quotidienne. Comptez environ 5 minutes.
        </p>
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-4 mb-6 space-y-2">
          <div className="flex items-center gap-2">
            <ClipboardList size={16} color="#1E40AF" strokeWidth={1.5} />
            <span style={{ fontSize: 14, fontWeight: 500, color: "#0B1220" }}>10 questions</span>
          </div>
          <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px" }}>
            Pour chaque question, choisissez l'affirmation qui décrit le mieux votre situation actuelle. Une seule réponse par question.
          </p>
        </div>
        <button
          onClick={() => setStep("questions")}
          className="w-full rounded-xl py-3.5 flex items-center justify-center gap-2"
          style={{ background: "#1E40AF", color: "#fff", fontSize: 16, fontWeight: 500, minHeight: 52 }}
        >
          Commencer le questionnaire <ChevronRight size={18} />
        </button>

        {/* History */}
        {patient.odiEntries.length > 0 && (
          <div className="mt-8">
            <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 12 }}>
              Historique ODI
            </h2>
            <div className="space-y-2">
              {patient.odiEntries.map((entry) => {
                const cat = getScoreCategory(entry.scorePercent);
                return (
                  <div key={entry.id} className="rounded-xl border border-[#D7DEE8] bg-white px-4 py-3 flex items-center justify-between">
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>
                        {new Date(entry.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                      </div>
                      <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>{cat.label}</div>
                    </div>
                    <div className="rounded-lg px-3 py-1.5" style={{ background: cat.bg }}>
                      <span style={{ fontSize: 18, fontWeight: 700, color: cat.color }}>{entry.scorePercent}</span>
                      <span style={{ fontSize: 12, color: cat.color }}>%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (step === "questions") {
    const q = questions[currentQ];
    const currentAnswer = answers[currentQ];

    return (
      <div className="px-4 py-5">
        {/* Progress */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 rounded-full h-2 bg-[#D7DEE8] overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${(progress / 10) * 100}%`, background: "#1E40AF" }}
            />
          </div>
          <span style={{ fontSize: 12, color: "#445066", lineHeight: "16px", whiteSpace: "nowrap" }}>
            {currentQ + 1} / 10
          </span>
        </div>

        <div className="mb-6">
          <div style={{ fontSize: 12, color: "#1E40AF", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
            Question {currentQ + 1}
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 600, color: "#0B1220", lineHeight: "26px" }}>
            {q.title}
          </h2>
        </div>

        <div className="space-y-2.5 mb-8">
          {q.options.map((opt, idx) => {
            const selected = currentAnswer === idx;
            return (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className="w-full text-left rounded-xl border p-4 transition-all"
                style={{
                  borderColor: selected ? "#1E40AF" : "#D7DEE8",
                  background: selected ? "#EEF2FF" : "#fff",
                  boxShadow: selected ? "0 0 0 2px #1E40AF20" : "none",
                }}
                aria-pressed={selected}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5"
                    style={{ borderColor: selected ? "#1E40AF" : "#D7DEE8" }}
                  >
                    {selected && <div className="w-2.5 h-2.5 rounded-full bg-[#1E40AF]" />}
                  </div>
                  <div>
                    <span style={{ fontSize: 12, color: selected ? "#1E40AF" : "#445066", fontWeight: 500 }}>
                      Réponse {idx} ({idx} point{idx > 1 ? "s" : ""})
                    </span>
                    <p style={{ fontSize: 14, color: "#0B1220", lineHeight: "20px", marginTop: 2 }}>{opt}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            disabled={currentQ === 0}
            className="flex-1 rounded-xl border border-[#D7DEE8] py-3 flex items-center justify-center gap-2 transition-opacity disabled:opacity-40"
            style={{ background: "#fff", color: "#0B1220", fontSize: 15, fontWeight: 500, minHeight: 48 }}
          >
            <ChevronLeft size={18} /> Précédente
          </button>

          {currentQ < 9 ? (
            <button
              onClick={handleNext}
              disabled={currentAnswer === -1}
              className="flex-1 rounded-xl py-3 flex items-center justify-center gap-2 transition-opacity disabled:opacity-40"
              style={{ background: "#1E40AF", color: "#fff", fontSize: 15, fontWeight: 500, minHeight: 48 }}
            >
              Suivante <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!allAnswered || saving}
              className="flex-1 rounded-xl py-3 flex items-center justify-center gap-2 transition-opacity disabled:opacity-40"
              style={{ background: "#1E40AF", color: "#fff", fontSize: 15, fontWeight: 500, minHeight: 48 }}
            >
              {saving ? (
                <>
                  <svg className="animate-spin" width="16" height="16" viewBox="0 0 18 18" fill="none">
                    <circle cx="9" cy="9" r="7" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                    <path d="M9 2a7 7 0 0 1 7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  Calcul…
                </>
              ) : (
                <>Terminer <Check size={18} /></>
              )}
            </button>
          )}
        </div>
      </div>
    );
  }

  // Result
  if (step === "result" && result) {
    const cat = getScoreCategory(result.pct);
    return (
      <div className="px-4 py-5">
        <div className="w-12 h-12 rounded-full bg-[#DCFCE7] flex items-center justify-center mb-5">
          <Check size={24} color="#166534" strokeWidth={2} />
        </div>
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px", marginBottom: 4 }}>
          Questionnaire terminé
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginBottom: 24 }}>
          Vos résultats ont été enregistrés et transmis à votre clinicien.
        </p>

        {/* Score */}
        <div className="rounded-2xl p-6 mb-6 flex flex-col items-center" style={{ background: cat.bg, border: `2px solid ${cat.color}30` }}>
          <div style={{ fontSize: 12, color: cat.color, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
            Score ODI
          </div>
          <div style={{ fontSize: 72, fontWeight: 700, color: cat.color, lineHeight: "80px" }}>
            {result.pct}<span style={{ fontSize: 24 }}>%</span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: cat.color, marginTop: 8 }}>{cat.label}</div>
          <div style={{ fontSize: 13, color: cat.color, marginTop: 4 }}>Score brut : {result.score} / 50</div>
        </div>

        {/* Scale reference */}
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-4 mb-6">
          <div style={{ fontSize: 13, fontWeight: 600, color: "#0B1220", marginBottom: 8 }}>Référence ODI</div>
          {[
            { range: "0–20 %", label: "Incapacité minimale", color: "#166534" },
            { range: "21–40 %", label: "Incapacité modérée", color: "#B45309" },
            { range: "41–60 %", label: "Incapacité sévère", color: "#B91C1C" },
            { range: "61–80 %", label: "Incapacité très sévère", color: "#B91C1C" },
            { range: "81–100 %", label: "Alitement complet", color: "#B91C1C" },
          ].map((r) => (
            <div key={r.range} className="flex items-center gap-3 py-1">
              <div className="w-2 h-2 rounded-full shrink-0" style={{ background: r.color }} />
              <span style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>{r.range} — {r.label}</span>
            </div>
          ))}
        </div>

        <button
          onClick={handleReset}
          className="w-full rounded-xl py-3 border border-[#D7DEE8] bg-white flex items-center justify-center gap-2"
          style={{ color: "#1E40AF", fontSize: 15, fontWeight: 500, minHeight: 48 }}
        >
          Nouveau questionnaire
        </button>
      </div>
    );
  }

  return null;
}
