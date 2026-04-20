import { useState } from "react";
import { Check, Minus, Plus, AlertCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function NRS() {
  const { patient, addNRSEntry } = useApp();
  const [score, setScore] = useState(5);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const scoreColor = (s: number) => {
    if (s <= 3) return "#166534";
    if (s <= 6) return "#B45309";
    return "#B91C1C";
  };

  const scoreBg = (s: number) => {
    if (s <= 3) return "#DCFCE7";
    if (s <= 6) return "#FEF3C7";
    return "#FEE2E2";
  };

  const scoreLabel = (s: number) => {
    if (s === 0) return "Aucune douleur";
    if (s <= 3) return "Douleur légère";
    if (s <= 6) return "Douleur modérée";
    if (s <= 9) return "Douleur sévère";
    return "Douleur maximale";
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    addNRSEntry(score);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="px-4 py-5">
      <div className="mb-6">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Évaluation de la douleur
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 4 }}>
          Douleur (0–10) · 0 = aucune douleur, 10 = douleur maximale
        </p>
      </div>

      {/* Score display */}
      <div
        className="rounded-2xl p-6 mb-6 flex flex-col items-center"
        style={{ background: scoreBg(score), border: `2px solid ${scoreColor(score)}30` }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            color: scoreColor(score),
            lineHeight: "88px",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {score}
        </div>
        <div style={{ fontSize: 15, color: scoreColor(score), fontWeight: 500, marginTop: 4 }}>
          {scoreLabel(score)}
        </div>
        <div style={{ fontSize: 12, color: "#445066", marginTop: 8 }}>NRS — Numerical Rating Scale</div>
      </div>

      {/* Slider */}
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => (
            <span key={v} style={{ fontSize: 11, color: v === score ? scoreColor(score) : "#D7DEE8", fontWeight: v === score ? 700 : 400 }}>
              {v}
            </span>
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={10}
          step={1}
          value={score}
          onChange={(e) => { setSaved(false); setScore(Number(e.target.value)); }}
          className="w-full h-2 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, ${scoreColor(score)} ${score * 10}%, #D7DEE8 ${score * 10}%)`,
            outline: "none",
          }}
          aria-label="Score de douleur NRS"
          aria-valuemin={0}
          aria-valuemax={10}
          aria-valuenow={score}
          aria-valuetext={`${score} sur 10 — ${scoreLabel(score)}`}
        />
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-center gap-6 mb-6">
        <button
          onClick={() => { setSaved(false); setScore(Math.max(0, score - 1)); }}
          disabled={score === 0}
          className="w-12 h-12 rounded-full border-2 border-[#D7DEE8] flex items-center justify-center transition-colors disabled:opacity-40"
          style={{ background: score === 0 ? "#F3F5F8" : "#fff" }}
          aria-label="Diminuer de 1"
        >
          <Minus size={20} color="#0B1220" strokeWidth={2} />
        </button>
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center"
          style={{ background: scoreBg(score), border: `2px solid ${scoreColor(score)}40` }}
        >
          <span style={{ fontSize: 36, fontWeight: 700, color: scoreColor(score) }}>{score}</span>
        </div>
        <button
          onClick={() => { setSaved(false); setScore(Math.min(10, score + 1)); }}
          disabled={score === 10}
          className="w-12 h-12 rounded-full border-2 border-[#D7DEE8] flex items-center justify-center transition-colors disabled:opacity-40"
          style={{ background: score === 10 ? "#F3F5F8" : "#fff" }}
          aria-label="Augmenter de 1"
        >
          <Plus size={20} color="#0B1220" strokeWidth={2} />
        </button>
      </div>

      {/* Save button */}
      {saved ? (
        <div className="rounded-xl border border-[#DCFCE7] bg-[#DCFCE7] p-4 flex items-center justify-center gap-2 mb-6">
          <Check size={18} color="#166534" strokeWidth={2} />
          <span style={{ fontSize: 15, fontWeight: 500, color: "#166534" }}>Séance enregistrée.</span>
        </div>
      ) : (
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full rounded-xl py-3.5 flex items-center justify-center gap-2 mb-6"
          style={{ background: saving ? "#93B4EF" : "#1E40AF", color: "#fff", fontSize: 16, fontWeight: 500, minHeight: 52 }}
        >
          {saving ? (
            <>
              <svg className="animate-spin" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                <path d="M9 2a7 7 0 0 1 7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Enregistrement…
            </>
          ) : (
            <>
              <Check size={18} />
              Enregistrer l'évaluation
            </>
          )}
        </button>
      )}

      {/* History */}
      <div>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 12 }}>
          Historique des évaluations
        </h2>
        {patient.nrsEntries.length === 0 ? (
          <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-6 text-center">
            <Activity size={24} color="#D7DEE8" strokeWidth={1.5} className="mx-auto mb-2" />
            <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>Aucune évaluation enregistrée.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {patient.nrsEntries.map((entry) => {
              const c = scoreColor(entry.score);
              return (
                <div
                  key={entry.id}
                  className="rounded-xl border border-[#D7DEE8] bg-white px-4 py-3 flex items-center justify-between"
                >
                  <div>
                    <div style={{ fontSize: 14, color: "#0B1220", lineHeight: "20px", fontWeight: 500 }}>
                      {new Date(entry.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
                    </div>
                    <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>{scoreLabel(entry.score)}</div>
                  </div>
                  <div
                    className="rounded-lg px-3 py-1.5"
                    style={{ background: scoreBg(entry.score) }}
                  >
                    <span style={{ fontSize: 18, fontWeight: 700, color: c }}>{entry.score}</span>
                    <span style={{ fontSize: 12, color: c }}>/10</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Context info */}
      <div className="mt-4 rounded-lg border border-[#D7DEE8] bg-[#F3F5F8] p-3 flex gap-2">
        <AlertCircle size={14} color="#445066" strokeWidth={1.5} className="shrink-0 mt-0.5" />
        <p style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
          L'échelle NRS ne remplace pas un avis médical. En cas de douleur aiguë intense, contactez votre clinicien ou les services d'urgence.
        </p>
      </div>
    </div>
  );
}
