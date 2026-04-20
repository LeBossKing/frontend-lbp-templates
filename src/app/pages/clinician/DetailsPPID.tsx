import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Edit, AlertTriangle, Activity, ClipboardList, CheckSquare, TrendingDown, TrendingUp } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useApp } from "../../context/AppContext";

export function DetailsPPID() {
  const { ppid } = useParams<{ ppid: string }>();
  const navigate = useNavigate();
  const { clinician } = useApp();

  const patient = clinician.patients.find((p) => p.ppid === ppid);
  const patientAlerts = clinician.alerts.filter((a) => a.ppid === ppid);

  if (!patient) {
    return (
      <div className="p-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 mb-4" style={{ color: "#1E40AF", fontSize: 14, fontWeight: 500 }}>
          <ArrowLeft size={16} /> Retour
        </button>
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-8 text-center">
          <p style={{ fontSize: 16, color: "#445066" }}>Patient introuvable.</p>
        </div>
      </div>
    );
  }

  const nrsColor = (s: number) => s <= 3 ? "#166534" : s <= 6 ? "#B45309" : "#B91C1C";

  // Build combined chart data
  const allDates = [
    ...patient.nrsHistory.map((d) => d.date),
    ...patient.odiHistory.map((d) => d.date),
  ].filter((v, i, a) => a.indexOf(v) === i).sort();

  const chartData = allDates.map((date) => {
    const nrsEntry = patient.nrsHistory.find((n) => n.date === date);
    const odiEntry = patient.odiHistory.find((o) => o.date === date);
    return {
      date: new Date(date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }),
      NRS: nrsEntry?.score ?? null,
      "ODI %": odiEntry?.scorePercent ?? null,
    };
  });

  const alertSevColors: Record<string, { text: string; bg: string; border: string }> = {
    high: { text: "#B91C1C", bg: "#FEE2E2", border: "#FCA5A5" },
    moderate: { text: "#B45309", bg: "#FEF3C7", border: "#FDE68A" },
  };

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      {/* Header */}
      <div className="flex items-start gap-4">
        <button
          onClick={() => navigate("/clinicien/patients")}
          className="p-2 rounded-lg border border-[#D7DEE8] bg-white hover:bg-[#F3F5F8] transition-colors shrink-0"
          aria-label="Retour aux patients"
        >
          <ArrowLeft size={18} color="#0B1220" strokeWidth={1.5} />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
              Dossier patient
            </h1>
            {patient.hasAlert && (
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{
                  background: alertSevColors[patient.alertSeverity]?.bg,
                  border: `1px solid ${alertSevColors[patient.alertSeverity]?.border}`,
                }}
              >
                <AlertTriangle size={12} color={alertSevColors[patient.alertSeverity]?.text} strokeWidth={2} />
                <span style={{ fontSize: 12, fontWeight: 500, color: alertSevColors[patient.alertSeverity]?.text }}>
                  {patientAlerts.length} alerte{patientAlerts.length > 1 ? "s" : ""}
                </span>
              </div>
            )}
          </div>
          <div style={{ fontFamily: "monospace", fontSize: 15, fontWeight: 500, color: "#445066", marginTop: 4, letterSpacing: "0.06em" }}>
            {patient.ppid}
          </div>
        </div>
        <button
          onClick={() => navigate(`/clinicien/programme/${patient.ppid}`)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg shrink-0"
          style={{ background: "#1E40AF", color: "#fff", fontSize: 14, fontWeight: 500 }}
        >
          <Edit size={15} />
          Ajuster le programme
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-[#D7DEE8] p-4">
          <div className="flex items-center gap-2 mb-2">
            <Activity size={16} color="#1E40AF" strokeWidth={1.5} />
            <span style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>Dernier NRS</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: nrsColor(patient.lastNRS), lineHeight: "32px" }}>
            {patient.lastNRS}<span style={{ fontSize: 14, color: "#445066" }}>/10</span>
          </div>
          <div style={{ fontSize: 11, color: "#445066", marginTop: 2 }}>
            {new Date(patient.lastNRSDate).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#D7DEE8] p-4">
          <div className="flex items-center gap-2 mb-2">
            <ClipboardList size={16} color="#0F766E" strokeWidth={1.5} />
            <span style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>Dernier ODI</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#0F766E", lineHeight: "32px" }}>
            {patient.lastODI}<span style={{ fontSize: 14, color: "#445066" }}>%</span>
          </div>
          <div style={{ fontSize: 11, color: "#445066", marginTop: 2 }}>
            {new Date(patient.lastODIDate).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#D7DEE8] p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckSquare size={16} color="#166534" strokeWidth={1.5} />
            <span style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>Séances</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#166534", lineHeight: "32px" }}>
            {patient.sessionsCount}
          </div>
          <div style={{ fontSize: 11, color: "#445066", marginTop: 2 }}>enregistrées</div>
        </div>

        <div className="bg-white rounded-xl border border-[#D7DEE8] p-4">
          <div className="flex items-center gap-2 mb-2">
            {patient.nrsHistory.length >= 2 && patient.nrsHistory[patient.nrsHistory.length - 1].score < patient.nrsHistory[0].score ? (
              <TrendingDown size={16} color="#166534" strokeWidth={1.5} />
            ) : (
              <TrendingUp size={16} color="#B45309" strokeWidth={1.5} />
            )}
            <span style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>Tendance NRS</span>
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "#0B1220", lineHeight: "24px" }}>
            {patient.nrsHistory.length >= 2
              ? `${patient.nrsHistory[patient.nrsHistory.length - 1].score > patient.nrsHistory[0].score ? "+" : ""}${patient.nrsHistory[patient.nrsHistory.length - 1].score - patient.nrsHistory[0].score} pts`
              : "—"}
          </div>
          <div style={{ fontSize: 11, color: "#445066", marginTop: 2 }}>depuis le début</div>
        </div>
      </div>

      {/* Charts */}
      <div className="bg-white rounded-xl border border-[#D7DEE8] p-5">
        <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 16 }}>
          Évolution des indicateurs
        </h2>
        {chartData.length < 2 ? (
          <div className="rounded-lg bg-[#F3F5F8] p-6 text-center">
            <p style={{ fontSize: 14, color: "#445066" }}>Données insuffisantes pour afficher le graphique.</p>
          </div>
        ) : (
          <>
            <div style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 4, right: 16, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F5F8" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#445066" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#445066" }} />
                  <Tooltip
                    contentStyle={{ fontSize: 12, border: "1px solid #D7DEE8", borderRadius: 8, padding: "6px 10px" }}
                  />
                  <Legend wrapperStyle={{ fontSize: 12, color: "#445066" }} />
                  <Line
                    type="monotone"
                    dataKey="NRS"
                    stroke="#1E40AF"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#1E40AF" }}
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="ODI %"
                    stroke="#0F766E"
                    strokeWidth={2}
                    dot={{ r: 4, fill: "#0F766E" }}
                    connectNulls={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Fallback table */}
            <div className="mt-4">
              <details>
                <summary style={{ fontSize: 13, color: "#1E40AF", fontWeight: 500, cursor: "pointer" }}>
                  Afficher les données en tableau
                </summary>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full" style={{ borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "#F3F5F8" }}>
                        {["Date", "NRS (/10)", "ODI (%)"].map((h) => (
                          <th key={h} className="px-3 py-2 text-left" style={{ fontSize: 12, fontWeight: 600, color: "#445066", borderBottom: "1px solid #D7DEE8" }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {chartData.map((row, i) => (
                        <tr key={i} style={{ borderBottom: "1px solid #F3F5F8" }}>
                          <td className="px-3 py-2" style={{ fontSize: 13, color: "#0B1220" }}>{row.date}</td>
                          <td className="px-3 py-2" style={{ fontSize: 13, color: row.NRS !== null ? nrsColor(row.NRS) : "#445066", fontWeight: row.NRS !== null ? 500 : 400 }}>
                            {row.NRS ?? "—"}
                          </td>
                          <td className="px-3 py-2" style={{ fontSize: 13, color: "#0F766E" }}>
                            {row["ODI %"] !== null ? `${row["ODI %"]}%` : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </div>
          </>
        )}
      </div>

      {/* Alerts */}
      <div className="bg-white rounded-xl border border-[#D7DEE8] p-5">
        <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 12 }}>
          Alertes actives
        </h2>
        {patientAlerts.length === 0 ? (
          <div className="rounded-lg bg-[#F3F5F8] p-4 text-center">
            <p style={{ fontSize: 14, color: "#445066" }}>Aucune alerte active pour ce patient.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {patientAlerts.map((alert) => {
              const colors = alertSevColors[alert.severity];
              return (
                <div
                  key={alert.id}
                  className="rounded-lg p-3 flex items-start gap-3"
                  style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
                >
                  <AlertTriangle size={16} color={colors.text} strokeWidth={1.5} className="shrink-0 mt-0.5" />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: colors.text, lineHeight: "18px" }}>
                      {alert.type}
                    </div>
                    <div style={{ fontSize: 13, color: colors.text, lineHeight: "18px", marginTop: 2 }}>
                      {alert.message}
                    </div>
                    <div style={{ fontSize: 11, color: colors.text, marginTop: 4 }}>
                      {new Date(alert.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* NRS History */}
      <div className="bg-white rounded-xl border border-[#D7DEE8] p-5">
        <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 12 }}>
          Dernières évaluations NRS
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F3F5F8" }}>
                {["Date", "Score NRS", "Niveau"].map((h) => (
                  <th key={h} className="px-4 py-2.5 text-left" style={{ fontSize: 12, fontWeight: 600, color: "#445066", borderBottom: "1px solid #D7DEE8" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...patient.nrsHistory].reverse().map((entry, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #F3F5F8" }}>
                  <td className="px-4 py-3" style={{ fontSize: 14, color: "#0B1220" }}>
                    {new Date(entry.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                  </td>
                  <td className="px-4 py-3">
                    <span style={{ fontSize: 16, fontWeight: 700, color: nrsColor(entry.score) }}>
                      {entry.score}
                    </span>
                    <span style={{ fontSize: 12, color: "#445066" }}>/10</span>
                  </td>
                  <td className="px-4 py-3">
                    <div
                      className="inline-flex items-center px-2.5 py-1 rounded-full"
                      style={{
                        background: entry.score <= 3 ? "#DCFCE7" : entry.score <= 6 ? "#FEF3C7" : "#FEE2E2",
                        fontSize: 12,
                        fontWeight: 500,
                        color: nrsColor(entry.score),
                      }}
                    >
                      {entry.score <= 3 ? "Léger" : entry.score <= 6 ? "Modéré" : "Sévère"}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
