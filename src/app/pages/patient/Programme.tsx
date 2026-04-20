import { useState } from "react";
import { ChevronDown, ChevronUp, Clock, RefreshCw, TrendingUp, AlertCircle, LayoutGrid } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function Programme() {
  const { patient, clinician } = useApp();
  const [expanded, setExpanded] = useState<string | null>(null);

  const program = clinician.programs[patient.ppid];

  if (!program) {
    return (
      <div className="px-4 py-5">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px", marginBottom: 8 }}>
          Programme d'exercices
        </h1>
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-8 flex flex-col items-center text-center mt-6">
          <LayoutGrid size={32} color="#D7DEE8" strokeWidth={1.5} className="mb-3" />
          <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 6 }}>
            Aucun programme disponible
          </h2>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>
            Votre clinicien n'a pas encore défini de programme d'exercices. Contactez-le pour plus d'informations.
          </p>
        </div>
        {!patient.isLinked && (
          <div className="mt-4 rounded-lg border border-[#FCA5A5] bg-[#FEE2E2] p-3 flex gap-2">
            <AlertCircle size={15} color="#B91C1C" strokeWidth={1.5} className="shrink-0 mt-0.5" />
            <p style={{ fontSize: 13, color: "#B91C1C", lineHeight: "18px" }}>
              Vous n'êtes pas encore lié à un clinicien. Utilisez un code d'invitation pour lier votre compte.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="px-4 py-5">
      <div className="mb-5">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Programme d'exercices
        </h1>
        <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px", marginTop: 4 }}>
          Mis à jour le {new Date(program.updatedDate).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
          {" · "}Prescrit par {patient.linkedClinicianName}
        </p>
      </div>

      {/* Summary */}
      <div className="rounded-xl border border-[#D7DEE8] bg-[#EEF2FF] p-4 mb-5">
        <div className="flex items-center gap-2 mb-1">
          <LayoutGrid size={15} color="#1E40AF" strokeWidth={1.5} />
          <span style={{ fontSize: 14, fontWeight: 500, color: "#1E40AF" }}>
            {program.exercises.length} exercice{program.exercises.length > 1 ? "s" : ""} au programme
          </span>
        </div>
        <p style={{ fontSize: 13, color: "#1E40AF", lineHeight: "18px" }}>
          Réalisez vos exercices régulièrement et enregistrez chaque séance dans l'onglet Adhérence.
        </p>
      </div>

      {/* Exercise cards */}
      <div className="space-y-3">
        {program.exercises.map((ex, idx) => {
          const isOpen = expanded === ex.id;
          return (
            <div
              key={ex.id}
              className="rounded-xl border border-[#D7DEE8] bg-white overflow-hidden"
            >
              {/* Header */}
              <button
                onClick={() => setExpanded(isOpen ? null : ex.id)}
                className="w-full px-4 py-4 flex items-center gap-3 text-left"
                aria-expanded={isOpen}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "#EEF2FF" }}
                >
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#1E40AF" }}>{idx + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontSize: 15, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>
                    {ex.title}
                  </div>
                  <div style={{ fontSize: 12, color: "#445066", lineHeight: "16px", marginTop: 2 }}>
                    {ex.frequency} · {ex.volume}
                  </div>
                </div>
                {isOpen ? (
                  <ChevronUp size={18} color="#445066" strokeWidth={1.5} />
                ) : (
                  <ChevronDown size={18} color="#445066" strokeWidth={1.5} />
                )}
              </button>

              {/* Expanded content */}
              {isOpen && (
                <div className="px-4 pb-4 border-t border-[#F3F5F8]">
                  <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 12, marginBottom: 12 }}>
                    {ex.description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3 rounded-lg bg-[#F3F5F8] p-3">
                      <Clock size={15} color="#445066" strokeWidth={1.5} className="shrink-0 mt-0.5" />
                      <div>
                        <div style={{ fontSize: 12, color: "#445066", fontWeight: 500, marginBottom: 2 }}>Fréquence</div>
                        <div style={{ fontSize: 14, color: "#0B1220", lineHeight: "20px" }}>{ex.frequency}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg bg-[#F3F5F8] p-3">
                      <RefreshCw size={15} color="#445066" strokeWidth={1.5} className="shrink-0 mt-0.5" />
                      <div>
                        <div style={{ fontSize: 12, color: "#445066", fontWeight: 500, marginBottom: 2 }}>Volume</div>
                        <div style={{ fontSize: 14, color: "#0B1220", lineHeight: "20px" }}>{ex.volume}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg bg-[#F3F5F8] p-3">
                      <TrendingUp size={15} color="#0F766E" strokeWidth={1.5} className="shrink-0 mt-0.5" />
                      <div>
                        <div style={{ fontSize: 12, color: "#445066", fontWeight: 500, marginBottom: 2 }}>Progression</div>
                        <div style={{ fontSize: 14, color: "#0B1220", lineHeight: "20px" }}>{ex.progression}</div>
                      </div>
                    </div>
                  </div>

                  {/* Instructions */}
                  <div className="mt-3 rounded-lg border border-[#D7DEE8] bg-white p-3">
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#0B1220", marginBottom: 4 }}>Instructions</div>
                    <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px" }}>{ex.instructions}</p>
                  </div>

                  {/* No video capture notice */}
                  <div className="mt-3 rounded-lg bg-[#F3F5F8] p-2.5 flex gap-2">
                    <AlertCircle size={13} color="#445066" strokeWidth={1.5} className="shrink-0 mt-0.5" />
                    <p style={{ fontSize: 11, color: "#445066", lineHeight: "16px" }}>
                      Aucun enregistrement vidéo n'est requis. Effectuez l'exercice et enregistrez votre séance manuellement.
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-lg border border-[#D7DEE8] bg-[#F3F5F8] p-3">
        <p style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
          Ce programme a été prescrit par votre clinicien. En cas de douleur aiguë lors d'un exercice, arrêtez et contactez votre clinicien.
        </p>
      </div>
    </div>
  );
}
