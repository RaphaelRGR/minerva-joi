import { useState } from "react";
import {
  Layers,
  Activity,
  AlertTriangle,
  TrendingUp,
  Brain,
  CheckCircle2,
  ArrowRight,
  Database,
  Cpu,
} from "lucide-react";

export function OperationalPipelineSection({ onOpenDiagnostic }: { onOpenDiagnostic?: () => void }) {
  const [activeVerb, setActiveVerb] = useState<number>(0);

  const verbs = [
    {
      step: "01",
      verb: "MAPEAR",
      icon: Layers,
      title: "Entender como a empresa realmente funciona",
      headline: "O Operational Graph nasce a partir da realidade da operação, não do organograma teórico.",
      bullets: [
        "Mapeamento de ativos físicos (máquinas, células, compressores)",
        "Fluxos de processo e tempos reais de ciclo",
        "Pessoas-chave e dependências de conhecimento concentrado",
        "Fornecedores críticos e insumos exclusivos",
        "Sistemas vigentes (ERP, MES, planilhas e histórico)",
      ],
      result: "Entrega inicial: Mapa de Ruptura Operacional da empresa.",
    },
    {
      step: "02",
      verb: "MONITORAR",
      icon: Activity,
      title: "Acompanhar dados relevantes em fluxo contínuo",
      headline: "Conectamos as fontes certas sem obrigar você a migrar ou trocar seus softwares atuais.",
      bullets: [
        "Ingestão contínua de ordens de serviço e manutenções no ERP/CMMS",
        "Coleta de telemetria dos pontos onde já existem sensores ou SCADA",
        "Registro de apontamentos de produção e paradas de linha no MES",
        "Histórico de laudos de inspeção e métricas de qualidade",
      ],
      result: "O mapa se mantém vivo e atualizado a cada turno.",
    },
    {
      step: "03",
      verb: "IDENTIFICAR",
      icon: AlertTriangle,
      title: "Revelar fragilidades antes que virem prejuízo",
      headline: "A Minerva cruza a malha de dependências para sinalizar onde o sistema está vulnerável.",
      bullets: [
        "Detecção de pontos únicos de falha (Single Points of Failure)",
        "Gargalos ocultos com formação de filas silenciosas",
        "Ativos com alta criticidade e baixa redundância",
        "Desvios anômalos de parâmetros operacionais",
      ],
      result: "Visibilidade antecipada de onde a operação pode quebrar.",
    },
    {
      step: "04",
      verb: "PRIORIZAR",
      icon: TrendingUp,
      title: "Responder qual problema tem maior impacto econômico",
      headline: "Nem toda anomalia tem a mesma relevância. Ajudamos a direcionar tempo e capital.",
      bullets: [
        "Cálculo de impacto financeiro em caso de parada do ativo",
        "Priorização de intervenções na manutenção preventiva",
        "Recomendação de onde instalar novos sensores com maior ROI",
        "Mitigação de fornecedores únicos com risco iminente",
      ],
      result: "Decisões de engenharia e gestão baseadas em risco real.",
    },
    {
      step: "05",
      verb: "APRENDER",
      icon: Brain,
      title: "Cada evento aumenta a inteligência operacional",
      headline: "Falhas resolvidas, manutenções e decisões viram aprendizado permanente da organização.",
      bullets: [
        "Fim das investigações duplicadas de problemas já ocorridos",
        "Preservação do conhecimento tácito quando um especialista sai",
        "Aprimoramento contínuo dos modelos causais de previsão",
        "A empresa acumula inteligência operacional a cada ciclo",
      ],
      result: "Uma operação progressivamente mais robusta e antifrágil.",
    },
  ];

  return (
    <section id="como-funciona" className="py-20 sm:py-28 border-b border-border/70 bg-card/30 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
            Metodologia & Tecnologia
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            Como a Minerva funciona.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Uma abordagem rigorosa em cinco verbos que transforma dados dispersos em
            inteligência preventiva e capacidade contínua.
          </p>
        </div>

        {/* Verbs Navigation Stepper */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-5 gap-2 border-b border-border/70 pb-4">
          {verbs.map((v, idx) => {
            const isCurrent = activeVerb === idx;
            const Icon = v.icon;

            return (
              <button
                key={v.verb}
                onClick={() => setActiveVerb(idx)}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isCurrent
                    ? "bg-[#1D493B] text-white border-[#1D493B] shadow-md dark:bg-[#2D6653]"
                    : "bg-card/70 border-border/70 hover:bg-muted/70 text-foreground"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className={isCurrent ? "text-emerald-300" : "text-muted-foreground"}>
                    {v.step}
                  </span>
                  <Icon className="w-4 h-4 opacity-80" />
                </div>
                <h4 className="mt-2 text-sm sm:text-base font-bold tracking-tight font-sans">
                  {v.verb}
                </h4>
              </button>
            );
          })}
        </div>

        {/* Active Verb Deep-Dive Box */}
        <div className="mt-8 rounded-2xl border border-border/80 bg-background p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#1D493B] dark:text-[#72B596] font-bold uppercase tracking-wider">
                <span>ETAPA {verbs[activeVerb].step}</span>
                <span>•</span>
                <span>{verbs[activeVerb].verb}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-semibold text-foreground font-sans tracking-tight">
                {verbs[activeVerb].title}
              </h3>

              <p className="text-sm sm:text-base text-foreground/90 font-medium leading-relaxed">
                {verbs[activeVerb].headline}
              </p>

              <ul className="space-y-2.5 pt-2">
                {verbs[activeVerb].bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-[#1D493B] dark:text-[#72B596] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 p-6 rounded-xl border border-border/80 bg-muted/30 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Entrega Desta Etapa:
                </span>
                <p className="text-sm font-semibold text-foreground font-sans">
                  {verbs[activeVerb].result}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60">
                <button
                  onClick={onOpenDiagnostic}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1D493B] dark:bg-[#72B596] text-white dark:text-black text-xs font-semibold shadow-xs hover:bg-[#15362C] transition-colors cursor-pointer"
                >
                  <span>Mapear minha operação com a Minerva</span>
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
