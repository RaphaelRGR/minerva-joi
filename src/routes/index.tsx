import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Navbar } from "@/components/minerva/Navbar";
import { HeroSection } from "@/components/minerva/HeroSection";
import { SilosProblemSection } from "@/components/minerva/SilosProblemSection";
import { InvisibleBottlenecksSection } from "@/components/minerva/InvisibleBottlenecksSection";
import { RuptureMapSection } from "@/components/minerva/RuptureMapSection";
import { LegacyMachinesSection } from "@/components/minerva/LegacyMachinesSection";
import { OperationalPipelineSection } from "@/components/minerva/OperationalPipelineSection";
import { ConsultingPlusSoftwareBanner } from "@/components/minerva/ConsultingPlusSoftwareBanner";
import { DualPersonaSection } from "@/components/minerva/DualPersonaSection";
import { SourceIntegrationsSection } from "@/components/minerva/SourceIntegrationsSection";
import { EvidenceAISection } from "@/components/minerva/EvidenceAISection";
import { EconomicImpactSection } from "@/components/minerva/EconomicImpactSection";
import { MapGrowthAndVisionSection } from "@/components/minerva/MapGrowthAndVisionSection";
import { FinalCTASection } from "@/components/minerva/FinalCTASection";
import { Footer } from "@/components/minerva/Footer";
import { DiagnosticModal } from "@/components/minerva/DiagnosticModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Minerva — Inteligência Operacional para a Indústria" },
      {
        name: "description",
        content:
          "Sua empresa é uma rede de dependências. A Minerva identifica pontos de ruptura, gargalos e riscos operacionais antes que virem prejuízo.",
      },
      { property: "og:title", content: "Minerva — Inteligência Operacional" },
      {
        property: "og:description",
        content:
          "Encontre onde sua operação pode quebrar antes que ela quebre. Operational Graph para indústrias complexas.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [diagnosticSource, setDiagnosticSource] = useState("hero");

  const handleOpenDiagnostic = (source = "general") => {
    setDiagnosticSource(source);
    setDiagnosticOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-[#1D493B] selection:text-white dark:selection:bg-[#72B596] dark:selection:text-black">
      {/* 1. Header Navigation */}
      <Navbar onOpenDiagnostic={handleOpenDiagnostic} />

      <main>
        {/* 2. Hero Section with Live Operational Graph */}
        <HeroSection onOpenDiagnostic={handleOpenDiagnostic} />

        {/* 3. Section 2: O Problema dos Silos (As áreas funcionam juntas, os dados nem sempre) */}
        <SilosProblemSection />

        {/* 4. Section 3: Gargalos Invisíveis (Onde a capacidade de entrega desapareceu?) */}
        <InvisibleBottlenecksSection />

        {/* 5. Section 4: Mapa de Ruptura Operacional (Primeira Entrega Comercial / Top 5) */}
        <RuptureMapSection onOpenDiagnostic={() => handleOpenDiagnostic("rupture_map")} />

        {/* 6. Section 5: Da Observação à Previsibilidade (Máquinas Antigas & Sensoriamento) */}
        <LegacyMachinesSection onOpenDiagnostic={() => handleOpenDiagnostic("legacy_machines")} />

        {/* 7. Section 6: Como a Minerva Funciona (Os 5 Verbos: Mapear, Monitorar, Identificar, Priorizar, Aprender) */}
        <OperationalPipelineSection onOpenDiagnostic={() => handleOpenDiagnostic("pipeline")} />

        {/* 8. Consulting + Software Model Banner (Consultoria identifica o problema, Minerva continua observando) */}
        <ConsultingPlusSoftwareBanner onOpenDiagnostic={() => handleOpenDiagnostic("consulting_banner")} />

        {/* 9. Section 7 & 8: Visão para o Gestor (Asteron Industries) & Visão para Quem Opera */}
        <DualPersonaSection onOpenDiagnostic={() => handleOpenDiagnostic("persona_view")} />

        {/* 10. Section 9: Fontes & Sistemas (ERP, MES, SCADA, CMMS, PLM, IoT) */}
        <SourceIntegrationsSection />

        {/* 11. Section 10: IA com Evidência (Zero Caixa-Preta • Caso CMM 02) */}
        <EvidenceAISection />

        {/* 12. Section 11: Impacto Econômico (Reduzir, Aumentar, Preservar) */}
        <EconomicImpactSection onOpenDiagnostic={() => handleOpenDiagnostic("roi_section")} />

        {/* 13. Section 12 & 13: Escala Progressiva do Mapa & Visão de Futuro Sóbria */}
        <MapGrowthAndVisionSection onOpenDiagnostic={() => handleOpenDiagnostic("growth_section")} />

        {/* 14. Section 14: CTA Final (Qual é o ponto de ruptura que sua empresa ainda não enxerga?) */}
        <FinalCTASection onOpenDiagnostic={handleOpenDiagnostic} />
      </main>

      {/* 15. Institutional Footer */}
      <Footer onOpenDiagnostic={() => handleOpenDiagnostic("footer")} />

      {/* 16. Two-Step Diagnostic & Qualification Modal */}
      <DiagnosticModal
        isOpen={diagnosticOpen}
        onClose={() => setDiagnosticOpen(false)}
        sourceCta={diagnosticSource}
      />
    </div>
  );
}
