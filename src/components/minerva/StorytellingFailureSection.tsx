import { useState } from "react";
import {
  AlertTriangle,
  Search,
  GitCommit,
  FileCheck2,
  Sliders,
  ArrowRight,
  TrendingUp,
  Cpu,
  History,
  Thermometer,
} from "lucide-react";

export function StorytellingFailureSection() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      step: "01",
      title: "Anomalia Identificada",
      subtitle: "Sensor PT100 acusa 98.4°C no Mancal Acoplado após 42 minutos em plena carga.",
      details: [
        "Equipamento: Turbo-Expansor AX-400 (Série 2026)",
        "Limite térmico normal de operação: 68°C",
        "Sintoma: Gradiente abrupto sem elevação prévia de vibração global",
      ],
      tag: "Sintoma Crítico",
      tagColor: "bg-rose-500/10 text-rose-600 border-rose-500/30",
    },
    {
      step: "02",
      title: "Ocorrências Semelhantes no Grafo",
      subtitle: "A Minerva varre a memória operacional e encontra 2 ocorrências idênticas em 2023.",
      details: [
        "Caso Histórico #1: Projeto Criogênico G-200 (Out/2023) — falha idêntica aos 45 minutos",
        "Caso Histórico #2: Teste de Qualificação T-388 — mesmo rolamento cerâmico BR-72",
        "Documento associado: Não-Conformidade NC-928 arquivada no ERP",
      ],
      tag: "Memória Técnica",
      tagColor: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30",
    },
    {
      step: "03",
      title: "Hipóteses Técnicas Estruturadas",
      subtitle: "O Company Graph organiza as hipóteses causais ranqueadas por evidências físicas.",
      details: [
        "Hipótese 1: Colapso do filme hidrodinâmico por viscosidade insuficiente (88% suporte)",
        "Hipótese 2: Sobrecarga dinâmica por desalinhamento angular (64% suporte)",
        "Hipóteses descartadas: Defeito de fabricação de pista (eliminado por laudo prévio)",
      ],
      tag: "Espaço Causal",
      tagColor: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30",
    },
    {
      step: "04",
      title: "Evidência Rastreada & Ação Recomendada",
      subtitle: "Acesso imediato à página 28 do laudo TR-209 e recomendação de teste eliminatório.",
      details: [
        "Evidência-Chave: Graxa sintética LX-22 delamina acima de 80°C sob cisalhamento extremo",
        "Ação Recomendada: Teste de espectrometria térmica imediato ou substituição por graxa VG 68",
        "Próximo passo proposto: Abertura da alteração de engenharia ECO-1142",
      ],
      tag: "Decisão Validada",
      tagColor: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
    },
  ];

  return (
    <section className="py-20 sm:py-28 border-b border-border/70 bg-card/40 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            Storytelling Operacional
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            Da anomalia ao contexto em minutos.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground">
            A Minerva não promete diagnósticos mágicos por IA. Ela organiza hipóteses,
            evidências e históricos para que especialistas investiguem com velocidade e precisão cirúrgica.
          </p>
        </div>

        {/* Interactive Incident Journey */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Timeline Steps */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            {steps.map((item, idx) => (
              <button
                key={item.step}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-4.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                  activeStep === idx
                    ? "bg-[#163F35] text-white border-emerald-500/60 shadow-md ring-1 ring-emerald-400/30 dark:bg-[#1F5143]"
                    : "bg-card/70 border-border/80 hover:bg-muted/70 text-foreground"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      activeStep === idx ? "text-emerald-300" : "text-muted-foreground"
                    }`}
                  >
                    ETAPA {item.step}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                      activeStep === idx
                        ? "bg-white/10 border-white/20 text-white"
                        : item.tagColor
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <h4 className="mt-2 text-base font-semibold tracking-tight font-sans">
                  {item.title}
                </h4>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    activeStep === idx ? "text-emerald-100/90" : "text-muted-foreground"
                  }`}
                >
                  {item.subtitle}
                </p>
              </button>
            ))}
          </div>

          {/* Right Column: Active Step Interactive Cockpit */}
          <div className="lg:col-span-7 rounded-2xl border border-border/80 bg-background/80 p-6 sm:p-8 flex flex-col justify-between shadow-sm relative">
            <div className="space-y-5">
              {/* Cockpit Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-border/80">
                <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <Thermometer className="w-4 h-4 text-rose-500" />
                  <span>CASO-AST-2026-FL902</span>
                </div>
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Rastreabilidade 100% Auditável
                </span>
              </div>

              {/* Step Title & Details */}
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                  Detalhamento Técnico • Etapa {steps[activeStep].step}
                </span>
                <h3 className="mt-1 text-xl sm:text-2xl font-semibold text-foreground">
                  {steps[activeStep].title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {steps[activeStep].subtitle}
                </p>
              </div>

              {/* Data points */}
              <div className="space-y-2 pt-2">
                {steps[activeStep].details.map((detail, dIdx) => (
                  <div
                    key={dIdx}
                    className="flex items-start gap-3 p-3 rounded-lg bg-muted/40 border border-border/60 text-xs font-mono"
                  >
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0 mt-0.5">
                      ›
                    </span>
                    <span className="text-foreground leading-relaxed">{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Step Navigation Controls */}
            <div className="pt-6 mt-6 border-t border-border/80 flex items-center justify-between">
              <span className="text-xs font-mono text-muted-foreground">
                Etapa {activeStep + 1} de {steps.length}
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                  className="px-3 py-1.5 rounded text-xs font-mono border border-border bg-card hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
                <button
                  disabled={activeStep === steps.length - 1}
                  onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono bg-[#163F35] dark:bg-[#1F5143] text-white hover:bg-[#12332B] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <span>Avançar</span>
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
