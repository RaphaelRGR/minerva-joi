import { useState } from "react";
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Clock,
  Wrench,
  Layers,
  Users,
  Building2,
  ShieldAlert,
} from "lucide-react";

interface RupturePoint {
  id: string;
  rank: string;
  name: string;
  type: string;
  criticality: "CRÍTICA" | "ALTA" | "MÉDIA";
  headline: string;
  dependencies: string[];
  impact: string;
  recommendation: string;
  mitigationTime: string;
}

export function RuptureMapSection({ onOpenDiagnostic }: { onOpenDiagnostic?: () => void }) {
  const [selectedId, setSelectedId] = useState<string>("pt1");

  const rupturePoints: RupturePoint[] = [
    {
      id: "pt1",
      rank: "01",
      name: "Torno CNC 04",
      type: "Ativo Crítico de Usinagem",
      criticality: "CRÍTICA",
      headline: "Se este ativo parar, 28% da capacidade da família X fica indisponível imediatamente.",
      dependencies: [
        "4 produtos estratégicos dependentes",
        "1 operador especialista em setup (Operador João)",
        "1 fornecedor crítico de ferramenta especial",
        "Sem redundância instalada na fábrica",
      ],
      impact: "Custo estimado de parada não programada: R$ 42.000 / dia em ociosidade e atrasos contratuais.",
      recommendation: "Instrumentar sensores de vibração e temperatura nos mancais; estocar 1 mancal de reserva imediata.",
      mitigationTime: "Diagnóstico e instrumentação em 10 dias úteis",
    },
    {
      id: "pt2",
      rank: "02",
      name: "Máquina de Medir CMM 02",
      type: "Gargalo de Inspeção Metrológica",
      criticality: "ALTA",
      headline: "Fila crescente de peças usinadas aguardando liberação para a célula de montagem final.",
      dependencies: [
        "100% dos lotes de alta precisão passam por este equipamento",
        "Inspeção manual consome 48 min por carcaça",
        "Montagem opera ociosa 18% do tempo aguardando laudo",
      ],
      impact: "Atraso no lead time total de entrega de 14 dias para peças que já estão usinadas.",
      recommendation: "Migrar para plano de inspeção estatística por amostragem e reativar CMM 01 para desbaste.",
      mitigationTime: "Reestruturação de fluxo em 5 dias",
    },
    {
      id: "pt3",
      rank: "03",
      name: "Fornecedor Forjados Omega",
      type: "Cadeia de Suprimentos / Dependência Única",
      criticality: "ALTA",
      headline: "Fornecedor único para ligas de alta temperatura com lead time dilatado para 73 dias.",
      dependencies: [
        "Nenhum fornecedor secundário qualificado no ERP",
        "Atraso médio registrado nas últimas 3 remessas: +22 dias",
        "Estoque de segurança atual cobre apenas 14 dias de produção",
      ],
      impact: "Risco iminente de desabastecimento da linha principal no próximo ciclo de produção.",
      recommendation: "Iniciar qualificação de segundo fornecedor homologado e recalibrar estoque mínimo.",
      mitigationTime: "Mitigação em 3 semanas",
    },
    {
      id: "pt4",
      rank: "04",
      name: "Especialista de Engenharia (Dr. Marcos)",
      type: "Concentração Crítica de Conhecimento",
      criticality: "MÉDIA",
      headline: "Única pessoa da organização que libera tolerâncias térmicas e pareceres de materiais.",
      dependencies: [
        "Centraliza 88% dos pareceres técnicos complexos",
        "Critérios de aceitação mantidos em notas pessoais e e-mails",
        "Fila média de 11 dias úteis aguardando sua assinatura técnica",
      ],
      impact: "Gargalo cognitivo invisível que atrasa lançamentos e revisões de engenharia.",
      recommendation: "Codificar regras de decisão e limites técnicos dentro do Operational Graph da Minerva.",
      mitigationTime: "Mapeamento do conhecimento em 12 dias",
    },
    {
      id: "pt5",
      rank: "05",
      name: "Compressor Central de Ar",
      type: "Infraestrutura Crítica da Planta",
      criticality: "CRÍTICA",
      headline: "Alimenta atuadores pneumáticos de 100% das máquinas; opera há 18 anos sem sensores.",
      dependencies: [
        "18 centros de usinagem e tornos dependem da pressão de ar constante",
        "Monitoramento atual apenas visual por manômetro de ponteiro",
        "Histórico de 2 quedas térmicas nos últimos 12 meses",
      ],
      impact: "Desarme do compressor derruba a pressão e paralisa toda a fábrica em menos de 90 segundos.",
      recommendation: "Instalar sensor de pressão na linha mestra e sensor de corrente no motor principal.",
      mitigationTime: "Instalação rápida em 48 horas",
    },
  ];

  const selectedPoint =
    rupturePoints.find((p) => p.id === selectedId) || rupturePoints[0];

  return (
    <section id="pontos-de-ruptura" className="py-20 sm:py-28 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
            Primeira Entrega Comercial
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            Veja a fragilidade da sua operação
            <br />
            <span className="text-[#1D493B] dark:text-[#72B596]">
              antes que ela vire prejuízo.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            O <strong>Mapa de Ruptura Operacional</strong> é como a Minerva começa:
            entramos na sua operação, mapeamos as dependências e entregamos um diagnóstico
            preciso dos pontos onde sua empresa corre maior risco de parar ou travar.
          </p>
        </div>

        {/* Interactive Rupture Map Cockpit */}
        <div className="mt-14 rounded-2xl border border-border/80 bg-card/70 shadow-xl overflow-hidden backdrop-blur-md">
          {/* Top Banner */}
          <div className="p-4 sm:p-5 bg-muted/60 border-b border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <AlertOctagon className="w-5 h-5 text-[#D36B63]" />
              <span className="text-xs sm:text-sm font-semibold text-foreground font-sans">
                Mapa de Ruptura • Top 5 Pontos Críticos Mapeados
              </span>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Empresa Modelo: Asteron Industries • Demonstração
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
            {/* Left: Top 5 List */}
            <div className="lg:col-span-5 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-border/80 space-y-2.5 bg-muted/20">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block mb-2">
                Selecione um Ponto de Ruptura:
              </span>

              {rupturePoints.map((pt) => {
                const isSelected = selectedId === pt.id;
                const critColor =
                  pt.criticality === "CRÍTICA"
                    ? "text-[#D36B63] bg-[#D36B63]/10 border-[#D36B63]/30"
                    : pt.criticality === "ALTA"
                      ? "text-[#D5A54A] bg-[#D5A54A]/10 border-[#D5A54A]/30"
                      : "text-blue-600 bg-blue-500/10 border-blue-500/30";

                return (
                  <button
                    key={pt.id}
                    onClick={() => setSelectedId(pt.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-card border-[#1D493B] dark:border-[#72B596] shadow-xs ring-1 ring-[#1D493B]/20"
                        : "bg-card/50 border-border/70 hover:bg-card/90"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-muted-foreground">
                          {pt.rank}
                        </span>
                        <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono border font-bold ${critColor}`}>
                          {pt.criticality}
                        </span>
                        <span className="text-[10px] font-mono text-muted-foreground truncate max-w-[120px]">
                          {pt.type}
                        </span>
                      </div>
                      <h4 className="mt-1 text-sm font-semibold text-foreground font-sans">
                        {pt.name}
                      </h4>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? "translate-x-1 text-[#1D493B] dark:text-[#72B596]" : "text-muted-foreground"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Deep Dive Detail on Selected Rupture Point */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-border/70">
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Ponto {selectedPoint.rank} • {selectedPoint.type}
                  </span>
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold uppercase bg-[#D36B63]/10 text-[#D36B63] border border-[#D36B63]/30">
                    Criticidade: {selectedPoint.criticality}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-foreground font-sans">
                    {selectedPoint.name}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/90 font-medium leading-relaxed">
                    “{selectedPoint.headline}”
                  </p>
                </div>

                {/* Dependencies List */}
                <div className="p-4 rounded-xl bg-muted/40 border border-border/70 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block font-bold">
                    Dependências Identificadas pela Minerva:
                  </span>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    {selectedPoint.dependencies.map((dep, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2">
                        <span className="text-[#1D493B] dark:text-[#72B596] font-mono font-bold">•</span>
                        <span>{dep}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Financial & Operational Impact */}
                <div className="p-3.5 rounded-lg border border-rose-500/25 bg-rose-500/5 text-xs font-mono space-y-1">
                  <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400 font-bold uppercase text-[10px]">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Impacto Operacional Estimado</span>
                  </div>
                  <p className="text-foreground leading-relaxed">{selectedPoint.impact}</p>
                </div>

                {/* Recommendation Box */}
                <div className="p-3.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono space-y-1">
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold block uppercase text-[10px]">
                    Recomendação de Mitigação:
                  </span>
                  <p className="text-foreground">{selectedPoint.recommendation}</p>
                </div>
              </div>

              {/* Bottom CTA to request diagnostic */}
              <div className="pt-4 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-mono text-muted-foreground">
                  Tempo de implantação do mapa: ~2 semanas
                </span>
                <button
                  onClick={onOpenDiagnostic}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#1D493B] dark:bg-[#72B596] text-white dark:text-black text-xs font-semibold shadow-xs hover:bg-[#15362C] transition-colors cursor-pointer"
                >
                  <span>Mapear pontos de ruptura da minha operação</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
