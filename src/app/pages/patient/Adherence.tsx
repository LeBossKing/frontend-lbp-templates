import { useState } from "react";
import { CheckCircle, Check, Calendar } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function Adherence() {
  const { patient, logSession } = useApp();
  const [logging, setLogging] = useState(false);
  const [justLogged, setJustLogged] = useState(false);

  const today = new Date().toISOString().slice(0, 10);
  const alreadyToday = patient.sessions.some((s) => s.date === today);

  const handleLog = async () => {
    setLogging(true);
    await new Promise((r) => setTimeout(r, 700));
    logSession();
    setLogging(false);
    setJustLogged(true);
    setTimeout(() => setJustLogged(false), 4000);
  };

  // Group sessions by month
  const byMonth: Record<string, typeof patient.sessions> = {};
  patient.sessions.forEach((s) => {
    const key = s.date.slice(0, 7);
    if (!byMonth[key]) byMonth[key] = [];
    byMonth[key].push(s);
  });

  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Adhérence
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 4 }}>
          Enregistrez chaque séance de rééducation réalisée.
        </p>
      </div>

      {/* Main action */}
      {justLogged ? (
        <div className="rounded-2xl border-2 border-[#166534] bg-[#DCFCE7] p-6 flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-[#166534] flex items-center justify-center mb-3">
            <Check size={28} color="#fff" strokeWidth={2.5} />
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "#166534", lineHeight: "26px" }}>
            Séance enregistrée.
          </div>
          <div style={{ fontSize: 14, color: "#166534", lineHeight: "20px", marginTop: 4 }}>
            Continuez comme ça ! Votre progression est transmise à votre clinicien.
          </div>
        </div>
      ) : alreadyToday ? (
        <div className="rounded-2xl border border-[#D7DEE8] bg-[#F3F5F8] p-6 flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-[#DCFCE7] flex items-center justify-center mb-3">
            <CheckCircle size={28} color="#166534" strokeWidth={1.5} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: "#166534", lineHeight: "24px" }}>
            Séance déjà enregistrée aujourd'hui
          </div>
          <div style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 4 }}>
            Revenez demain pour enregistrer votre prochaine séance.
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-[#1E40AF] bg-[#EEF2FF] p-6 flex flex-col items-center text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-[#1E40AF] flex items-center justify-center mb-3">
            <CheckCircle size={28} color="#fff" strokeWidth={1.5} />
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "#0B1220", lineHeight: "26px", marginBottom: 4 }}>
            Séance réalisée ?
          </div>
          <div style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginBottom: 20 }}>
            Appuyez pour enregistrer votre séance de rééducation du jour.
          </div>
          <button
            onClick={handleLog}
            disabled={logging}
            className="w-full max-w-xs rounded-xl py-3.5 flex items-center justify-center gap-2 transition-opacity"
            style={{
              background: logging ? "#93B4EF" : "#1E40AF",
              color: "#fff",
              fontSize: 16,
              fontWeight: 500,
              minHeight: 52,
            }}
          >
            {logging ? (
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
                Séance réalisée
              </>
            )}
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="rounded-xl border border-[#D7DEE8] bg-white p-4">
          <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginBottom: 4 }}>Total séances</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#1E40AF", lineHeight: "32px" }}>
            {patient.sessions.length}
          </div>
        </div>
        <div className="rounded-xl border border-[#D7DEE8] bg-white p-4">
          <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginBottom: 4 }}>Ce mois</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#0F766E", lineHeight: "32px" }}>
            {patient.sessions.filter(s => s.date.startsWith(new Date().toISOString().slice(0, 7))).length}
          </div>
        </div>
      </div>

      {/* History by month */}
      <div>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 12 }}>
          Historique des séances
        </h2>
        {patient.sessions.length === 0 ? (
          <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-6 flex flex-col items-center text-center">
            <Calendar size={28} color="#D7DEE8" strokeWidth={1.5} className="mb-2" />
            <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>
              Aucune séance enregistrée. Commencez votre programme !
            </p>
          </div>
        ) : (
          Object.entries(byMonth)
            .sort((a, b) => b[0].localeCompare(a[0]))
            .map(([month, sessions]) => (
              <div key={month} className="mb-4">
                <div style={{ fontSize: 12, color: "#445066", fontWeight: 500, textTransform: "capitalize", marginBottom: 8 }}>
                  {new Date(month + "-01").toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
                  <span className="ml-2 px-1.5 py-0.5 rounded bg-[#EEF2FF] text-[#1E40AF]" style={{ fontSize: 11, fontWeight: 600 }}>
                    {sessions.length}
                  </span>
                </div>
                <div className="space-y-2">
                  {sessions.map((session) => (
                    <div
                      key={session.id}
                      className="rounded-xl border border-[#D7DEE8] bg-white px-4 py-3 flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-[#DCFCE7] flex items-center justify-center shrink-0">
                        <Check size={16} color="#166534" strokeWidth={2} />
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>
                          {new Date(session.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
                        </div>
                        <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>Séance enregistrée</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
}
