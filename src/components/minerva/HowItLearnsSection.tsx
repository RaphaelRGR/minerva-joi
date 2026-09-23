import { useState } from "react";
import {
  Database,
  Cpu,
  Network,
  UserCheck,
  FileCheck,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export function HowItLearnsSection() {
  const steps = [
    {
      number: "01",
      icon: Database,
      title: "Fontes Heterogêneas",
      description:
        "Conecta-se a PDFs, relatórios de teste, sistemas PLM/ERP, FMEAs, planilhas e e-mails técnicos sem exigir migração ou reestruturação manual prévia.",
      badges: ["PDFs de Fornecedores", "Ensaios de Bancada", "Históricos ERP", "FMEA"],
    },
    {
      number: "02",
      icon: Cpu,
      title: "Extração com Proveniência",
      description:
        "Identifica entidades técnicas, grandezas de engenharia, limites de projeto e relações causais, preservando o ponteiro exato para a página e linha de origem.",
      badges: ["Tolerâncias ISO", "Grandezas Físicas", "OCR Semântico", "Causalidade"],
    },
    {
      number: "03",
      icon: Network,
      title: "Construção do Company Graph",
      description:
        "Vincula produtos a componentes, materiais, testes, sintomas e requisitos em uma malha relacional navegável, viva e permanentemente auditável.",
      badges: ["Nós Técnicos", "Cadeias de Dependência", "Detecção de Padrões"],
    },
    {
      number: "04",
      icon: UserCheck,
      title: "Validação por Especialistas",
      description:
        "Engenheiros confirmam, contestam ou ajustam hipóteses. Cada decisão retroalimenta o grafo, tornando a memória da empresa progressivamente mais robusta.",
      badges: ["Extraído", "Suportado", "Revisado", "Validado", "Contestado"],
    },
  ];

  const lifecycleStatuses = [
    { label: "Extraído", color: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30", desc: "Identificado por extração semântica com proveniência de página." },
    { label: "Suportado", color: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-500/30", desc: "Corroborado por dados de ensaios ou telemetria operacional." },
    { label: "Revisado", color: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30", desc: "Em análise ativa pela equipe multidisciplinar de engenharia." },
    { label: "Validado", color: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30", desc: "Aprovado por especialista sênior com assinatura digital." },
    { label: "Contestado / Refutado", color: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30", desc: "Refutado com laudo físico para evitar investigações duplicadas no futuro." },
  ];

  return (
    <section id="como-aprende" className="py-20 sm:py-28 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Title & Key Philosophy */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            Arquitetura de Conhecimento
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            Como a Minerva aprende.
          </h2>
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-[#163F35]/10 to-teal-500/10 border border-emerald-500/30 max-w-2xl mx-auto">
            <p className="text-base sm:text-lg font-semibold text-emerald-900 dark:text-emerald-200 tracking-tight font-sans">
              “A IA sugere. A evidência sustenta. O especialista valida.”
            </p>
          </div>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            A memória técnica corporativa não surge de palpites estatísticos sem lastro. Ela é
            construída a partir de fontes verificadas e consolidada por decisões humanas rastreáveis.
          </p>
        </div>

        {/* 4 Pipeline Stages */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative p-6 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xs flex flex-col justify-between hover:border-[#163F35]/40 transition-all shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-lg bg-muted/60 text-[#163F35] dark:text-[#34D399]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-foreground font-sans">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-border/60 flex flex-wrap gap-1.5">
                  {step.badges.map((badge) => (
                    <span
                      key={badge}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-muted/70 text-foreground/80 border border-border/50"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Verification Statuses Ribbon */}
        <div className="mt-12 p-6 rounded-2xl border border-border/80 bg-muted/30">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Ciclo de Rastreabilidade
              </span>
              <h4 className="text-base font-semibold text-foreground mt-0.5">
                Estados de Certeza do Company Graph
              </h4>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Zero alucinação: nada é marcado como verdade sem evidência física
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {lifecycleStatuses.map((st) => (
              <div
                key={st.label}
                className="p-3 rounded-xl border border-border/70 bg-card/80 space-y-1.5"
              >
                <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-mono font-semibold border ${st.color}`}>
                  {st.label}
                </span>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
