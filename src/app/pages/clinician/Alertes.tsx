import { useNavigate } from "react-router";
import { AlertTriangle, Bell, ExternalLink, CheckCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function Alertes() {
  const { clinician, markAlertRead } = useApp();
  const navigate = useNavigate();

  const unread = clinician.alerts.filter((a) => !a.read);
  const read = clinician.alerts.filter((a) => a.read);

  const sevColors: Record<string, { text: string; bg: string; border: string; badge: string }> = {
    high: { text: "#B91C1C", bg: "#FEE2E2", border: "#FCA5A5", badge: "#B91C1C" },
    moderate: { text: "#B45309", bg: "#FEF3C7", border: "#FDE68A", badge: "#B45309" },
  };

  const sevLabel: Record<string, string> = {
    high: "Alerte haute",
    moderate: "Modérée",
  };

  const renderAlert = (alert: typeof clinician.alerts[0]) => {
    const colors = sevColors[alert.severity];
    return (
      <div
        key={alert.id}
        className="rounded-xl border p-4 flex gap-4"
        style={{ borderColor: colors.border, background: colors.bg, opacity: alert.read ? 0.7 : 1 }}
      >
        <AlertTriangle size={20} color={colors.text} strokeWidth={1.5} className="shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <div
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full"
              style={{ background: colors.badge, color: "#fff" }}
            >
              <span style={{ fontSize: 11, fontWeight: 600 }}>{sevLabel[alert.severity]}</span>
            </div>
            <span style={{ fontFamily: "monospace", fontSize: 12, color: colors.text, fontWeight: 500 }}>
              {alert.ppid}
            </span>
            {!alert.read && (
              <div className="w-2 h-2 rounded-full bg-[#B91C1C] ml-auto" aria-label="Non lu" />
            )}
          </div>
          <div style={{ fontSize: 14, fontWeight: 500, color: colors.text, lineHeight: "20px", marginBottom: 2 }}>
            {alert.type}
          </div>
          <div style={{ fontSize: 13, color: colors.text, lineHeight: "18px", marginBottom: 8 }}>
            {alert.message}
          </div>
          <div style={{ fontSize: 11, color: colors.text }}>
            {new Date(alert.date).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </div>
        </div>
        <div className="flex flex-col gap-2 shrink-0">
          <button
            onClick={() => navigate(`/clinicien/patient/${alert.ppid}`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D7DEE8] hover:bg-[#F3F5F8] transition-colors"
            style={{ fontSize: 12, fontWeight: 500, color: "#0B1220" }}
          >
            <ExternalLink size={13} strokeWidth={1.5} />
            Dossier
          </button>
          {!alert.read && (
            <button
              onClick={() => markAlertRead(alert.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D7DEE8] hover:bg-[#F3F5F8] transition-colors"
              style={{ fontSize: 12, fontWeight: 500, color: "#445066" }}
            >
              <CheckCircle size={13} strokeWidth={1.5} />
              Lu
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Alertes
        </h1>
        {unread.length > 0 && (
          <div
            className="flex items-center justify-center rounded-full px-2.5 py-0.5"
            style={{ background: "#B91C1C", color: "#fff", fontSize: 12, fontWeight: 700 }}
          >
            {unread.length}
          </div>
        )}
      </div>

      {clinician.alerts.length === 0 ? (
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-12 flex flex-col items-center text-center">
          <Bell size={40} color="#D7DEE8" strokeWidth={1} className="mb-4" />
          <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 6 }}>
            Aucune alerte active
          </h2>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>
            Toutes les situations de vos patients sont dans les paramètres normaux.
          </p>
        </div>
      ) : (
        <>
          {/* Unread */}
          {unread.length > 0 && (
            <div className="mb-6">
              <h2 style={{ fontSize: 14, fontWeight: 600, color: "#0B1220", lineHeight: "20px", marginBottom: 10 }}>
                Non lues ({unread.length})
              </h2>
              <div className="space-y-3">
                {unread.map(renderAlert)}
              </div>
            </div>
          )}

          {/* Read */}
          {read.length > 0 && (
            <div>
              <h2 style={{ fontSize: 14, fontWeight: 600, color: "#445066", lineHeight: "20px", marginBottom: 10 }}>
                Lues ({read.length})
              </h2>
              <div className="space-y-3">
                {read.map(renderAlert)}
              </div>
            </div>
          )}
        </>
      )}

      {/* Severity guide */}
      <div className="mt-8 rounded-xl border border-[#D7DEE8] bg-white p-4">
        <h3 style={{ fontSize: 13, fontWeight: 600, color: "#0B1220", lineHeight: "18px", marginBottom: 10 }}>
          Référence des niveaux d'alerte
        </h3>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#B91C1C] shrink-0" />
            <div>
              <span style={{ fontSize: 13, fontWeight: 500, color: "#B91C1C" }}>Alerte haute — </span>
              <span style={{ fontSize: 13, color: "#445066" }}>NRS ≥ 7 consécutifs, absence prolongée, aggravation rapide.</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#B45309] shrink-0" />
            <div>
              <span style={{ fontSize: 13, fontWeight: 500, color: "#B45309" }}>Modérée — </span>
              <span style={{ fontSize: 13, color: "#445066" }}>Faible adhérence, légère régression des scores.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
