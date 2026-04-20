import { useState } from "react";
import { useNavigate } from "react-router";
import { Check, AlertCircle, FileText, ArrowRight } from "lucide-react";
import { useApp } from "../../context/AppContext";

export function Consentement() {
  const [loading, setLoading] = useState(false);
  const { acceptConsent, patient } = useApp();
  const navigate = useNavigate();

  const handleAccept = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    acceptConsent();
    navigate("/patient/accueil");
  };

  const consentText = [
    {
      title: "1. Objet du traitement",
      body: "LombaSuivi collecte et traite les données relatives à votre douleur lombaire (scores NRS, questionnaires ODI, séances d'adhérence) dans le cadre d'un suivi de rééducation. Ces données sont associées à votre identifiant pseudonyme (PPID) uniquement. Aucune donnée permettant votre identification directe n'est collectée.",
    },
    {
      title: "2. Base légale",
      body: "Le traitement repose sur votre consentement explicite (art. 6(1)(a) RGPD) et sur les nécessités du suivi de soins (art. 9(2)(h) RGPD). Vous pouvez retirer votre consentement à tout moment en contactant votre clinicien.",
    },
    {
      title: "3. Destinataires des données",
      body: "Seul le clinicien auquel vous êtes lié par code d'invitation peut consulter vos données. Les administrateurs de la plateforme ont accès aux journaux d'audit uniquement (sans accès au contenu clinique). Aucune donnée n'est transmise à des tiers commerciaux.",
    },
    {
      title: "4. Durée de conservation",
      body: "Vos données sont conservées pendant la durée de votre prise en charge, puis archivées conformément à la réglementation en vigueur sur les données de santé (5 ans après la fin du suivi).",
    },
    {
      title: "5. Vos droits",
      body: "Vous disposez d'un droit d'accès, de rectification et d'effacement de vos données, dans le cadre des obligations légales applicables. Pour exercer ces droits, contactez votre clinicien ou l'équipe de la plateforme. En cas de réclamation, vous pouvez saisir la CNIL.",
    },
    {
      title: "6. Sécurité",
      body: "Les données sont chiffrées en transit (TLS) et au repos. Les accès sont journalisés et soumis à des contrôles stricts. Votre compte est pseudonyme : votre identité réelle n'est jamais associée à vos données cliniques dans le système.",
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="px-4 py-4 border-b border-[#D7DEE8] flex items-center gap-2 shrink-0">
        <div className="w-6 h-6 rounded bg-[#1E40AF] flex items-center justify-center">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
            <path d="M8 1.5L14.5 8L8 14.5M8 1.5L1.5 8L8 14.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <span style={{ fontSize: 16, fontWeight: 600, color: "#0B1220" }}>LombaSuivi</span>
        <div className="ml-auto flex items-center gap-1.5">
          <FileText size={14} color="#445066" strokeWidth={1.5} />
          <span style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
            Version {patient.consentVersion}
          </span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-sm mx-auto px-4 py-6">
          {/* Header */}
          <div className="mb-6">
            <h1 style={{ fontSize: 20, fontWeight: 600, color: "#0B1220", lineHeight: "28px", marginBottom: 8 }}>
              Consentement éclairé
            </h1>
            <div className="flex items-center gap-2">
              <span
                className="px-2 py-0.5 rounded border border-[#1D4ED8] bg-[#DBEAFE]"
                style={{ fontSize: 11, color: "#1D4ED8", fontWeight: 500 }}
              >
                v{patient.consentVersion}
              </span>
              <span style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
                {new Date(patient.consentDate).toLocaleDateString("fr-FR", {
                  day: "2-digit", month: "long", year: "numeric",
                })}
              </span>
            </div>
          </div>

          {/* Notice */}
          <div className="rounded-xl border border-[#D7DEE8] bg-[#F3F5F8] p-3 mb-5 flex gap-2">
            <AlertCircle size={15} color="#445066" strokeWidth={1.5} className="shrink-0 mt-0.5" />
            <p style={{ fontSize: 13, color: "#445066", lineHeight: "18px" }}>
              Lisez attentivement ce document. En continuant, vous acceptez que LombaSuivi traite vos données de santé aux fins décrites ci-dessous.
            </p>
          </div>

          {/* Consent sections */}
          <div className="space-y-4 mb-6">
            {consentText.map((section) => (
              <div key={section.title} className="rounded-xl border border-[#D7DEE8] bg-white p-4">
                <h2 style={{ fontSize: 14, fontWeight: 600, color: "#0B1220", lineHeight: "20px", marginBottom: 6 }}>
                  {section.title}
                </h2>
                <p style={{ fontSize: 14, color: "#445066", lineHeight: "20px" }}>{section.body}</p>
              </div>
            ))}
          </div>

          {/* Version + timestamp */}
          <div className="rounded-lg border border-[#D7DEE8] bg-[#F3F5F8] p-3 mb-6">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <div style={{ fontSize: 11, color: "#445066", marginBottom: 2 }}>Version du document</div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "#0B1220" }}>v{patient.consentVersion}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#445066", marginBottom: 2 }}>Date d'émission</div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "#0B1220" }}>
                  {new Date(patient.consentDate).toLocaleDateString("fr-FR")}
                </div>
              </div>
            </div>
          </div>

          {/* No pre-checked consent */}
          <div className="rounded-xl border-2 border-[#1E40AF] bg-[#EEF2FF] p-4 mb-4">
            <p style={{ fontSize: 14, color: "#0B1220", lineHeight: "20px" }}>
              En cliquant sur <strong>« Accepter et continuer »</strong>, je confirme avoir lu et compris ce document de consentement, et j'accepte le traitement de mes données de santé pseudonymisées par LombaSuivi aux fins décrites.
            </p>
          </div>

          <button
            onClick={handleAccept}
            disabled={loading}
            className="w-full rounded-xl py-3.5 flex items-center justify-center gap-2 transition-opacity"
            style={{
              background: loading ? "#93B4EF" : "#1E40AF",
              color: "#fff",
              fontSize: 16,
              fontWeight: 500,
              minHeight: 52,
            }}
          >
            {loading ? (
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
                Accepter et continuer
              </>
            )}
          </button>

          <p className="mt-3 text-center" style={{ fontSize: 12, color: "#445066", lineHeight: "16px" }}>
            Le refus du consentement empêche l'utilisation de la plateforme.
          </p>
        </div>
      </div>
    </div>
  );
}
