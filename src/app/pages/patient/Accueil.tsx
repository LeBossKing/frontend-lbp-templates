import { useNavigate } from "react-router";
import { Activity, ClipboardList, CheckSquare, LayoutGrid, Link2, ChevronRight, AlertCircle, TrendingDown } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function Accueil() {
  const navigate = useNavigate();
  const { patient } = useApp();

  const lastNRS = patient.nrsEntries[0];
  const lastODI = patient.odiEntries[0];

  const nrsColor = (s: number) => s <= 3 ? "#166534" : s <= 6 ? "#B45309" : "#B91C1C";
  const odiLabel = (p: number) => p < 20 ? "Incapacité minimale" : p < 40 ? "Incapacité modérée" : p < 60 ? "Incapacité sévère" : "Incapacité très sévère";

  const quickActions = [
    {
      label: "Évaluer ma douleur",
      sublabel: "NRS — Numerical Rating Scale",
      icon: Activity,
      color: "#1E40AF",
      bg: "#EEF2FF",
      to: "/patient/nrs",
    },
    {
      label: "Questionnaire fonctionnel",
      sublabel: "ODI — Oswestry Disability Index",
      icon: ClipboardList,
      color: "#0F766E",
      bg: "#F0FDF4",
      to: "/patient/odi",
    },
    {
      label: "Enregistrer une séance",
      sublabel: "Adhérence au programme",
      icon: CheckSquare,
      color: "#166534",
      bg: "#DCFCE7",
      to: "/patient/adherence",
    },
  ];

  return (
    <div className="px-4 py-5 space-y-5">
      {/* Welcome */}
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Bonjour
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 2 }}>
          {new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
        </p>
      </div>

      {/* Link warning if not linked */}
      {!patient.isLinked && (
        <div className="rounded-xl border border-[#FCA5A5] bg-[#FEE2E2] p-3 flex items-start gap-2">
          <AlertCircle size={15} color="#B91C1C" strokeWidth={1.5} className="shrink-0 mt-0.5" />
          <div>
            <p style={{ fontSize: 13, fontWeight: 500, color: "#B91C1C", lineHeight: "18px" }}>
              Aucun clinicien lié
            </p>
            <p style={{ fontSize: 13, color: "#B91C1C", lineHeight: "18px" }}>
              Liez votre compte à un clinicien pour partager votre suivi.
            </p>
          </div>
        </div>
      )}

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* NRS card */}
        <div
          className="rounded-xl border border-[#D7DEE8] bg-white p-4 cursor-pointer active:scale-95 transition-transform"
          onClick={() => navigate("/patient/nrs")}
          role="button"
          tabIndex={0}
          aria-label="Voir la douleur NRS"
        >
          <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginBottom: 6 }}>Dernière douleur</div>
          {lastNRS ? (
            <>
              <div style={{ fontSize: 32, fontWeight: 700, color: nrsColor(lastNRS.score), lineHeight: "36px" }}>
                {lastNRS.score}<span style={{ fontSize: 16, color: "#445066" }}>/10</span>
              </div>
              <div style={{ fontSize: 11, color: "#445066", marginTop: 4, lineHeight: "14px" }}>
                {new Date(lastNRS.date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
              </div>
            </>
          ) : (
            <div style={{ fontSize: 14, color: "#445066" }}>—</div>
          )}
        </div>

        {/* ODI card */}
        <div
          className="rounded-xl border border-[#D7DEE8] bg-white p-4 cursor-pointer active:scale-95 transition-transform"
          onClick={() => navigate("/patient/odi")}
          role="button"
          tabIndex={0}
          aria-label="Voir l'ODI"
        >
          <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginBottom: 6 }}>Dernier ODI</div>
          {lastODI ? (
            <>
              <div style={{ fontSize: 32, fontWeight: 700, color: "#0F766E", lineHeight: "36px" }}>
                {lastODI.scorePercent}<span style={{ fontSize: 16, color: "#445066" }}>%</span>
              </div>
              <div style={{ fontSize: 11, color: "#445066", marginTop: 4, lineHeight: "14px" }}>
                {odiLabel(lastODI.scorePercent)}
              </div>
            </>
          ) : (
            <div style={{ fontSize: 14, color: "#445066" }}>—</div>
          )}
        </div>

        {/* Sessions card */}
        <div className="rounded-xl border border-[#D7DEE8] bg-white p-4">
          <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginBottom: 6 }}>Séances ce mois</div>
          <div style={{ fontSize: 32, fontWeight: 700, color: "#1E40AF", lineHeight: "36px" }}>
            {patient.sessions.length}
          </div>
          <div style={{ fontSize: 11, color: "#445066", marginTop: 4, lineHeight: "14px" }}>
            enregistrées
          </div>
        </div>

        {/* Trend card */}
        <div className="rounded-xl border border-[#D7DEE8] bg-white p-4">
          <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginBottom: 6 }}>Évolution</div>
          <div className="flex items-center gap-1">
            <TrendingDown size={24} color="#166534" strokeWidth={2} />
            <span style={{ fontSize: 18, fontWeight: 600, color: "#166534", lineHeight: "24px" }}>Amélioration</span>
          </div>
          <div style={{ fontSize: 11, color: "#445066", marginTop: 4, lineHeight: "14px" }}>NRS −3 pts / 2 sem.</div>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 style={{ fontSize: 14, fontWeight: 600, color: "#0B1220", lineHeight: "20px", marginBottom: 12 }}>
          Actions rapides
        </h2>
        <div className="space-y-2.5">
          {quickActions.map(({ label, sublabel, icon: Icon, color, bg, to }) => (
            <button
              key={to}
              onClick={() => navigate(to)}
              className="w-full rounded-xl border border-[#D7DEE8] bg-white p-4 flex items-center gap-4 text-left transition-colors hover:border-[#1E40AF]/30 hover:bg-[#F9FAFB] active:scale-[0.98] transition-transform"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: bg }}>
                <Icon size={20} color={color} strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 15, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>{label}</div>
                <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginTop: 1 }}>{sublabel}</div>
              </div>
              <ChevronRight size={18} color="#D7DEE8" strokeWidth={2} />
            </button>
          ))}
        </div>
      </div>

      {/* Secondary links */}
      <div className="rounded-xl border border-[#D7DEE8] bg-white divide-y divide-[#D7DEE8] overflow-hidden">
        <button
          onClick={() => navigate("/patient/programme")}
          className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-[#F3F5F8] transition-colors"
        >
          <LayoutGrid size={18} color="#1E40AF" strokeWidth={1.5} />
          <span style={{ fontSize: 15, color: "#0B1220", lineHeight: "20px" }}>Mon programme d'exercices</span>
          <ChevronRight size={16} color="#D7DEE8" strokeWidth={2} className="ml-auto" />
        </button>
        <button
          onClick={() => navigate("/patient/lier-clinicien")}
          className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-[#F3F5F8] transition-colors"
        >
          <Link2 size={18} color={patient.isLinked ? "#0F766E" : "#B45309"} strokeWidth={1.5} />
          <span style={{ fontSize: 15, color: "#0B1220", lineHeight: "20px" }}>
            {patient.isLinked ? `Lié à ${patient.linkedClinicianName}` : "Lier à un clinicien"}
          </span>
          <ChevronRight size={16} color="#D7DEE8" strokeWidth={2} className="ml-auto" />
        </button>
      </div>
    </div>
  );
}
