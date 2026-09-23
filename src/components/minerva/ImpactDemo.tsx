import { useState } from "react";
import {
  GitBranch,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Sliders,
  Layers,
  Wrench,
  ShieldAlert,
  Clock,
  Building2,
  FileSpreadsheet,
} from "lucide-react";

interface ImpactItem {
  id: string;
  category: "mecanica" | "lubrificacao" | "requisito" | "teste" | "fmea" | "suprimentos" | "procedimento";
  target: string;
  subsystem: string;
  impactLevel: "critico" | "medio" | "informativo";
  details: string;
  actionRequired: string;
  responsible: string;
}

export function ImpactDemo() {
  const [selectedItemId, setSelectedItemId] = useState<string>("alojamento");

  const impacts: ImpactItem[] = [
    {
      id: "alojamento",
      category: "mecanica",
      target: "Alojamento do Mancal (Cárter)",
      subsystem: "Estrutura Mecânica",
      impactLevel: "critico",
      details:
        "O rolamento BR-81 possui anel externo retificado para ajuste de interferência H6. A carcaça atual está usinada em H7 (+0.025 mm), gerando risco de rotação do anel externo.",
      actionRequired: "Revisar desenho de usinagem DWG-AX400-012 para tolerância H6.",
      responsible: "Engenharia de Produto / Usinagem",
    },
    {
      id: "lubrificacao",
      category: "lubrificacao",
      target: "Especificação de Graxa (LX-22)",
      subsystem: "Tribologia & Lubrificação",
      impactLevel: "medio",
      details:
        "O volume interno de esferas do BR-81 requer 18.5 cm³ de lubrificante (vs 14.0 cm³ do BR-72). Sublubrificação causará superaquecimento prematuro.",
      actionRequired: "Atualizar ficha de abastecimento para 18.5g de graxa sintética LX-22.",
      responsible: "Engenharia de Lubrificação",
    },
    {
      id: "requisito",
      category: "requisito",
      target: "Requisito REQ-0082 (API 617)",
      subsystem: "Conformidade de Projeto",
      impactLevel: "critico",
      details:
        "O requisito estipula vida útil mínima L10h > 20.000 horas sob temperatura contínua < 82°C. O BR-81 estende a vida calculada para 34.000 horas.",
      actionRequired: "Emitir parecer de validação técnica do REQ-0082 assinado pelo especialista.",
      responsible: "Confiabilidade & Qualidade",
    },
    {
      id: "teste",
      category: "teste",
      target: "Protocolo de Teste Térmico T-388",
      subsystem: "Validação & Ensaios",
      impactLevel: "critico",
      details:
        "Mudança de rolamento primário invalida a certificação térmica anterior. Exige realização de ensaio contínuo de 120 horas em banco dinâmico.",
      actionRequired: "Agendar bancada B-03 para teste T-388 na semana 43.",
      responsible: "Laboratório de Ensaios",
    },
    {
      id: "fmea",
      category: "fmea",
      target: "Matriz FMEA (Item 4.2: Gripamento)",
      subsystem: "Gestão de Risco",
      impactLevel: "medio",
      details:
        "O RPN (Risk Priority Number) de falha por superaquecimento cai de 280 para 84 com as esferas em cerâmica de nitreto de silício (Si3N4).",
      actionRequired: "Revisar e aprovar revisão 04 da FMEA de projeto.",
      responsible: "Engenharia de Qualidade",
    },
    {
      id: "suprimentos",
      category: "suprimentos",
      target: "Fornecedor Primário (Timken / SKF)",
      subsystem: "Cadeia de Suprimentos",
      impactLevel: "critico",
      details:
        "O rolamento BR-81 tem lead time de entrega de 8 semanas (vs 3 semanas do BR-72). Estoque de segurança deve ser ajustado para 12 unidades.",
      actionRequired: "Atualizar lead time no ERP e emitir requisição de compras para 12 peças.",
      responsible: "Supply Chain & Compras",
    },
    {
      id: "procedimento",
      category: "procedimento",
      target: "Procedimento POP-MAN-014",
      subsystem: "Operações & Montagem",
      impactLevel: "medio",
      details:
        "A nova porca de fixação de precisão exige torque de aperto de 54 Nm com chave dinamométrica calibrada (anterior: 48 Nm).",
      actionRequired: "Treinar equipe de montadores da linha e atualizar ficha instrucional.",
      responsible: "Engenharia de Manufatura",
    },
  ];

  const selectedItem =
    impacts.find((item) => item.id === selectedItemId) || impacts[0];

  return (
    <section id="impact" className="py-20 sm:py-28 border-b border-border/70 bg-card/30 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            Capacidade Central 02
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            MINERVA IMPACT
          </h2>
          <p className="mt-2 text-xl font-medium text-emerald-800 dark:text-emerald-300 font-sans">
            “Se mudarmos isso, o que pode ser afetado?”
          </p>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Uma mudança raramente afeta apenas uma peça. Antes de aprovar uma alteração
            de engenharia (ECO), a Minerva mapeia todas as ramificações em requisitos,
            testes, processos, fornecedores, FMEA e procedimentos de montagem.
          </p>
        </div>

        {/* Change Banner & Interactive Dependency Matrix */}
        <div className="mt-12 rounded-2xl border border-border/80 bg-background/90 shadow-lg overflow-hidden">
          {/* Proposed Change Header */}
          <div className="p-5 bg-muted/60 border-b border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-700 dark:text-purple-400 border border-purple-500/30">
                <GitBranch className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Proposta de Alteração de Engenharia (ECO-1142)
                </span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="font-mono font-semibold text-foreground text-sm sm:text-base">
                    Substituir Rolamento BR-72
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-300 text-sm sm:text-base">
                    Rolamento Reforçado BR-81
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 font-medium">
                7 Subsistemas Impactados
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 font-medium">
                Requer Validação Multidisciplinar
              </span>
            </div>
          </div>

          {/* Two-column Impact Explorer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
            {/* Left: Interactive Dependency Nodes List */}
            <div className="lg:col-span-6 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-border/80 space-y-2 bg-muted/20">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-3">
                Grafo de Ramificações Identificadas
              </span>

              {impacts.map((item) => {
                const isSelected = selectedItemId === item.id;
                const levelColor =
                  item.impactLevel === "critico"
                    ? "text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/30"
                    : "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/30";

                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedItemId(item.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-card border-[#163F35] dark:border-emerald-400 shadow-xs ring-1 ring-[#163F35]/20 dark:ring-emerald-400/20"
                        : "bg-card/50 border-border/70 hover:bg-card/90 text-foreground"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                          {item.subsystem}
                        </span>
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono border uppercase font-medium ${levelColor}`}>
                          {item.impactLevel}
                        </span>
                      </div>
                      <h4 className="mt-1 text-sm font-semibold text-foreground font-sans">
                        {item.target}
                      </h4>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? "translate-x-1 text-[#163F35] dark:text-emerald-400" : "text-muted-foreground"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Selected Impact Deep Dive */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-border/70">
                  <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    Análise de Impacto Sistêmico
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded text-xs font-mono font-medium border ${
                      selectedItem.impactLevel === "critico"
                        ? "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/30"
                        : "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30"
                    }`}
                  >
                    Nível de Risco: {selectedItem.impactLevel.toUpperCase()}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-mono text-emerald-700 dark:text-emerald-300">
                    {selectedItem.subsystem}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">
                    {selectedItem.target}
                  </h3>
                </div>

                <div className="p-4 rounded-xl bg-muted/40 border border-border/70 text-xs sm:text-sm text-foreground/90 leading-relaxed font-sans">
                  <p className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider mb-1.5">
                    Impacto Físico & Operacional Detectado
                  </p>
                  {selectedItem.details}
                </div>

                <div className="space-y-2">
                  <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/5 text-xs font-mono space-y-1">
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold block uppercase text-[10px] tracking-wider">
                      Ação Obrigatória Pré-Aprovação
                    </span>
                    <p className="text-foreground">{selectedItem.actionRequired}</p>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-muted/30 text-xs font-mono text-muted-foreground">
                    <span>Equipe Responsável:</span>
                    <span className="font-medium text-foreground">{selectedItem.responsible}</span>
                  </div>
                </div>
              </div>

              {/* Approval status banner */}
              <div className="pt-4 border-t border-border/70 flex items-center justify-between text-xs font-mono">
                <span className="text-muted-foreground">
                  Status: Aguardando assinatura técnica dos 7 responsáveis
                </span>
                <span className="text-amber-600 dark:text-amber-400 font-semibold">
                  Alçada: ECO Nível 2
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
