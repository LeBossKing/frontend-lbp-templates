import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Plus, Trash2, Check, AlertCircle, GripVertical } from "lucide-react";
import { useApp } from "../../context/AppContext";
import type { Exercise, Program } from "../../context/AppContext";

function ExerciseEditor({
  exercise,
  index,
  onChange,
  onRemove,
}: {
  exercise: Exercise;
  index: number;
  onChange: (ex: Exercise) => void;
  onRemove: () => void;
}) {
  const field = (label: string, key: keyof Exercise, placeholder: string, textarea?: boolean) => (
    <div>
      <label style={{ fontSize: 13, fontWeight: 500, color: "#0B1220", lineHeight: "18px", display: "block", marginBottom: 4 }}>
        {label}
      </label>
      {textarea ? (
        <textarea
          value={exercise[key] as string}
          onChange={(e) => onChange({ ...exercise, [key]: e.target.value })}
          placeholder={placeholder}
          rows={3}
          className="w-full px-3 py-2 rounded-lg border bg-white resize-none"
          style={{ borderColor: "#D7DEE8", fontSize: 14, color: "#0B1220", outline: "none", lineHeight: "20px" }}
          onFocus={(e) => { e.target.style.borderColor = "#2563EB"; }}
          onBlur={(e) => { e.target.style.borderColor = "#D7DEE8"; }}
        />
      ) : (
        <input
          type="text"
          value={exercise[key] as string}
          onChange={(e) => onChange({ ...exercise, [key]: e.target.value })}
          placeholder={placeholder}
          className="w-full px-3 py-2 rounded-lg border bg-white"
          style={{ borderColor: "#D7DEE8", fontSize: 14, color: "#0B1220", outline: "none" }}
          onFocus={(e) => { e.target.style.borderColor = "#2563EB"; }}
          onBlur={(e) => { e.target.style.borderColor = "#D7DEE8"; }}
        />
      )}
    </div>
  );

  return (
    <div className="rounded-xl border border-[#D7DEE8] bg-white p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <GripVertical size={18} color="#D7DEE8" strokeWidth={1.5} />
          <div className="w-7 h-7 rounded-lg bg-[#EEF2FF] flex items-center justify-center">
            <span style={{ fontSize: 13, fontWeight: 700, color: "#1E40AF" }}>{index + 1}</span>
          </div>
          <span style={{ fontSize: 15, fontWeight: 600, color: "#0B1220" }}>
            {exercise.title || "Exercice sans titre"}
          </span>
        </div>
        <button
          onClick={onRemove}
          className="p-1.5 rounded-lg hover:bg-[#FEE2E2] transition-colors"
          aria-label="Supprimer cet exercice"
        >
          <Trash2 size={16} color="#B91C1C" strokeWidth={1.5} />
        </button>
      </div>

      <div className="space-y-3">
        {field("Titre de l'exercice", "title", "Ex. : Étirement des ischio-jambiers")}
        {field("Description", "description", "Description courte de la position ou du mouvement", true)}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {field("Fréquence", "frequency", "Ex. : Quotidien, 5 fois/semaine")}
          {field("Volume", "volume", "Ex. : 3 × 30 s par côté")}
        </div>
        {field("Progression", "progression", "Ex. : Augmenter à 45 s en semaine 3")}
        {field("Instructions cliniques", "instructions", "Consignes de sécurité, vigilances, conseils", true)}
      </div>
    </div>
  );
}

export function EditeurProgramme() {
  const { ppid } = useParams<{ ppid: string }>();
  const navigate = useNavigate();
  const { clinician, updateProgram } = useApp();

  const existing = ppid ? clinician.programs[ppid] : null;
  const patient = ppid ? clinician.patients.find((p) => p.ppid === ppid) : null;

  const [exercises, setExercises] = useState<Exercise[]>(
    existing?.exercises ?? []
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleAdd = () => {
    setExercises([
      ...exercises,
      {
        id: `ex-${Date.now()}`,
        title: "",
        description: "",
        frequency: "",
        volume: "",
        progression: "",
        instructions: "",
      },
    ]);
    setSaved(false);
  };

  const handleChange = (idx: number, updated: Exercise) => {
    const copy = [...exercises];
    copy[idx] = updated;
    setExercises(copy);
    setSaved(false);
  };

  const handleRemove = (idx: number) => {
    setExercises(exercises.filter((_, i) => i !== idx));
    setSaved(false);
  };

  const handleSave = async () => {
    if (!ppid) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 900));
    const program: Program = {
      ppid,
      exercises,
      updatedDate: new Date().toISOString().slice(0, 10),
    };
    updateProgram(ppid, program);
    setSaving(false);
    setSaved(true);
  };

  return (
    <div className="p-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(ppid ? `/clinicien/patient/${ppid}` : "/clinicien/patients")}
          className="p-2 rounded-lg border border-[#D7DEE8] bg-white hover:bg-[#F3F5F8] transition-colors shrink-0"
          aria-label="Retour"
        >
          <ArrowLeft size={18} color="#0B1220" strokeWidth={1.5} />
        </button>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
            Éditeur de programme
          </h1>
          {ppid && (
            <div style={{ fontFamily: "monospace", fontSize: 13, color: "#445066", marginTop: 2, letterSpacing: "0.06em" }}>
              {ppid}
            </div>
          )}
        </div>
      </div>

      {/* Patient info */}
      {patient && (
        <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-4 mb-6 flex items-center gap-4">
          <div>
            <div style={{ fontSize: 12, color: "#445066", marginBottom: 2 }}>Patient</div>
            <div style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 500, color: "#0B1220" }}>{patient.ppid}</div>
          </div>
          <div className="h-8 w-px bg-[#D7DEE8]" />
          <div>
            <div style={{ fontSize: 12, color: "#445066", marginBottom: 2 }}>Dernier NRS</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#0B1220" }}>{patient.lastNRS}/10</div>
          </div>
          <div className="h-8 w-px bg-[#D7DEE8]" />
          <div>
            <div style={{ fontSize: 12, color: "#445066", marginBottom: 2 }}>Dernier ODI</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "#0B1220" }}>{patient.lastODI}%</div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="rounded-lg border border-[#D7DEE8] bg-[#EEF2FF] p-3 mb-5 flex gap-2">
        <AlertCircle size={14} color="#1E40AF" strokeWidth={1.5} className="shrink-0 mt-0.5" />
        <p style={{ fontSize: 13, color: "#1E40AF", lineHeight: "18px" }}>
          Ce programme est transmis au patient dès l'enregistrement. Vérifiez chaque exercice avant de sauvegarder. Les modifications sont auditées.
        </p>
      </div>

      {/* Empty state */}
      {exercises.length === 0 && (
        <div className="rounded-xl border-2 border-dashed border-[#D7DEE8] p-10 flex flex-col items-center text-center mb-5">
          <div style={{ fontSize: 16, fontWeight: 500, color: "#445066", marginBottom: 6 }}>
            Aucun exercice dans ce programme
          </div>
          <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>
            Ajoutez des exercices pour construire le programme de rééducation.
          </p>
        </div>
      )}

      {/* Exercise list */}
      <div className="space-y-4 mb-5">
        {exercises.map((ex, idx) => (
          <ExerciseEditor
            key={ex.id}
            exercise={ex}
            index={idx}
            onChange={(updated) => handleChange(idx, updated)}
            onRemove={() => handleRemove(idx)}
          />
        ))}
      </div>

      {/* Add exercise */}
      <button
        onClick={handleAdd}
        className="w-full rounded-xl border-2 border-dashed border-[#D7DEE8] py-3.5 flex items-center justify-center gap-2 hover:border-[#1E40AF] hover:bg-[#EEF2FF] transition-colors mb-6"
        style={{ color: "#1E40AF", fontSize: 14, fontWeight: 500 }}
      >
        <Plus size={18} />
        Ajouter un exercice
      </button>

      {/* Save */}
      {saved && (
        <div className="rounded-xl border border-[#A7F3D0] bg-[#DCFCE7] p-3 mb-4 flex items-center gap-2">
          <Check size={16} color="#166534" strokeWidth={2} />
          <span style={{ fontSize: 14, fontWeight: 500, color: "#166534" }}>Programme enregistré et transmis au patient.</span>
        </div>
      )}
      <button
        onClick={handleSave}
        disabled={saving || exercises.length === 0}
        className="w-full rounded-xl py-3.5 flex items-center justify-center gap-2 transition-opacity disabled:opacity-50"
        style={{ background: "#1E40AF", color: "#fff", fontSize: 16, fontWeight: 500, minHeight: 52 }}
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
            Enregistrer le programme
          </>
        )}
      </button>
    </div>
  );
}
