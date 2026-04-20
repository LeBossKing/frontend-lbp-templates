import { useNavigate } from "react-router";
import { HelpCircle, AlertCircle, UserPlus, ArrowRight, ChevronRight, ShieldAlert } from "lucide-react";

export function Aide() {
  const navigate = useNavigate();

  const faqs = [
    {
      q: "Comment contacter mon clinicien ?",
      a: "Contactez votre clinicien directement par les moyens habituels (téléphone, consultation, messagerie sécurisée de votre établissement). LombaSuivi ne dispose pas de messagerie interne.",
    },
    {
      q: "Que faire si ma douleur s'aggrave ?",
      a: "En cas d'aggravation soudaine, contactez votre clinicien ou les services d'urgence si nécessaire. LombaSuivi est un outil de suivi, non un service d'urgence.",
    },
    {
      q: "Mes données sont-elles sécurisées ?",
      a: "Oui. Vos données sont chiffrées, pseudonymisées (PPID), et seul votre clinicien lié peut les consulter. Aucune donnée d'identité réelle n'est stockée.",
    },
    {
      q: "Comment changer mon mot de passe ?",
      a: "Dans le MVP, le changement de mot de passe n'est pas disponible en libre-service. Contactez votre clinicien pour initier la procédure.",
    },
  ];

  return (
    <div className="px-4 py-5">
      <div className="mb-6">
        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px" }}>
          Aide / Perte d'accès
        </h1>
        <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px", marginTop: 4 }}>
          Informations pratiques et procédures en cas de difficulté.
        </p>
      </div>

      {/* MVP limitation — most prominent */}
      <div className="rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] p-4 mb-6">
        <div className="flex items-start gap-3">
          <ShieldAlert size={20} color="#B91C1C" strokeWidth={1.5} className="shrink-0 mt-0.5" />
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#B91C1C", lineHeight: "20px", marginBottom: 6 }}>
              Perte d'accès — Limitation MVP
            </div>
            <p style={{ fontSize: 14, color: "#B91C1C", lineHeight: "20px", marginBottom: 8 }}>
              Dans le MVP, il n'y a pas de réinitialisation par e-mail. Si vous avez perdu votre identifiant ou mot de passe :
            </p>
            <ol className="space-y-1.5" style={{ paddingLeft: 16 }}>
              <li style={{ fontSize: 13, color: "#B91C1C", lineHeight: "18px" }}>
                1. Créez un nouveau compte (nouveau PPID généré).
              </li>
              <li style={{ fontSize: 13, color: "#B91C1C", lineHeight: "18px" }}>
                2. Informez votre clinicien de votre nouveau PPID.
              </li>
              <li style={{ fontSize: 13, color: "#B91C1C", lineHeight: "18px" }}>
                3. Reliez votre nouveau compte via un nouveau code d'invitation.
              </li>
            </ol>
          </div>
        </div>
      </div>

      <button
        onClick={() => navigate("/patient/creer-compte")}
        className="w-full rounded-xl py-3 flex items-center justify-center gap-2 mb-6 border-2 border-[#1E40AF] bg-white"
        style={{ color: "#1E40AF", fontSize: 15, fontWeight: 500, minHeight: 48 }}
      >
        <UserPlus size={18} />
        Créer un nouveau compte
        <ArrowRight size={16} />
      </button>

      {/* FAQ */}
      <div>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0B1220", lineHeight: "24px", marginBottom: 12 }}>
          Questions fréquentes
        </h2>
        <div className="space-y-3">
          {faqs.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-[#D7DEE8] bg-white p-4">
              <div className="flex items-start gap-2 mb-2">
                <HelpCircle size={15} color="#1E40AF" strokeWidth={1.5} className="shrink-0 mt-0.5" />
                <span style={{ fontSize: 14, fontWeight: 500, color: "#0B1220", lineHeight: "20px" }}>
                  {item.q}
                </span>
              </div>
              <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px", paddingLeft: 20 }}>
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Note PPID */}
      <div className="mt-6 rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-4">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle size={15} color="#445066" strokeWidth={1.5} />
          <span style={{ fontSize: 14, fontWeight: 500, color: "#0B1220" }}>Conservez votre PPID</span>
        </div>
        <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px" }}>
          Votre PPID est votre identifiant pseudonyme. Notez-le dans un endroit sécurisé. En cas de perte de compte, votre clinicien pourra faire le lien avec votre PPID pour retrouver votre historique.
        </p>
        <button
          onClick={() => navigate("/patient/mon-ppid")}
          className="mt-3 flex items-center gap-1.5"
          style={{ color: "#1E40AF", fontSize: 13, fontWeight: 500 }}
        >
          Voir mon PPID <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
