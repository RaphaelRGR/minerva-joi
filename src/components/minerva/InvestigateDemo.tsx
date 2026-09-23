import { useState } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  FileText,
  AlertTriangle,
  ChevronRight,
  ExternalLink,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Sparkles,
  Info,
  SlidersHorizontal,
} from "lucide-react";

interface Hypothesis {
  id: string;
  code: string;
  title: string;
  confidence: number;
  confidenceLabel: string;
  confidenceType: "strong" | "moderate" | "limited";
  reasoning: string;
  evidenceCount: number;
  evidences: { id: string; name: string; page: string; excerpt: string }[];
  status: "pending" | "confirmed" | "contested";
  contestedReason?: string;
}

export function InvestigateDemo() {
  const [hypotheses, setHypotheses] = useState<Hypothesis[]>([
    {
      id: "h1",
      code: "HIP-01",
      title: "Lubrificação inadequada: filme de graxa delamina a 18.000 RPM sob calor acumulado",
      confidence: 88,
      confidenceLabel: "Evidência Forte",
      confidenceType: "strong",
      reasoning:
        "A graxa especificada (LX-22, base ISO VG 32) atinge viscosidade crítica de apenas 4.8 cSt a 90°C. Sob rotação de 18.000 RPM, ocorre colapso do filme hidrodinâmico, gerando atrito metal-metal e escalada térmica exponencial.",
      evidenceCount: 4,
      evidences: [
        {
          id: "ev1",
          name: "Laudo Tribológico TR-209",
          page: "Pág. 28, Seção 4.3",
          excerpt:
            "“Sob cisalhamento sustentado (>15k RPM), a graxa LX-22 apresentou separação de óleo de 18.4%, excedendo o limite de segurança de 5%.”",
        },
        {
          id: "ev2",
          name: "Relatório de Teste Térmico T-388",
          page: "Pág. 12, Gráfico Térmico",
          excerpt:
            "“Curva térmica idêntica observada no protótipo G-200 quando submetido a ciclo de 45 minutos com o mesmo lubrificante.”",
        },
        {
          id: "ev3",
          name: "Não-Conformidade NC-928 (ERP)",
          page: "Registro Histórico #928",
          excerpt:
            "“Recomendada revisão do lubrificante de mancal de alta velocidade para classe VG 68 ou superior.”",
        },
      ],
      status: "confirmed",
    },
    {
      id: "h2",
      code: "HIP-02",
      title: "Sobrecarga dinâmica radial no anel interno por esforço axial descompensado",
      confidence: 62,
      confidenceLabel: "Evidência Moderada",
      confidenceType: "moderate",
      reasoning:
        "Variações de contrapressão no estágio compressor podem induzir carga axial residual sobre o rolamento BR-72 além da capacidade estática de 24 kN.",
      evidenceCount: 2,
      evidences: [
        {
          id: "ev4",
          name: "Espectro FFT de Vibração (Run 412)",
          page: "Canal Radial 1A",
          excerpt:
            "“Elevação discreta na frequência de passagem de esferas (BPFI), indicando carregamento assimétrico transitório.”",
        },
      ],
      status: "pending",
    },
    {
      id: "h3",
      code: "HIP-03",
      title: "Desalinhamento angular de montagem do eixo rotor (>0.05 mm)",
      confidence: 29,
      confidenceLabel: "Evidência Limitada",
      confidenceType: "limited",
      reasoning:
        "Possível imperfeição na concentricidade durante o aperto do flange de acoplamento.",
      evidenceCount: 1,
      evidences: [
        {
          id: "ev5",
          name: "Checklist de Montagem POP-MAN-014",
          page: "Ficha de Inspeção Final",
          excerpt:
            "“Leitura de relógio comparador indicou desvio de 0.032 mm, dentro da tolerância de fábrica de 0.040 mm.”",
        },
      ],
      status: "pending",
    },
  ]);

  const [selectedHypId, setSelectedHypId] = useState<string>("h1");
  const [activeTab, setActiveTab] = useState<"active" | "discarded">("active");
  const [selectedEvidence, setSelectedEvidence] = useState<{
    name: string;
    page: string;
    excerpt: string;
  } | null>(null);

  const selectedHyp = hypotheses.find((h) => h.id === selectedHypId) || hypotheses[0];

  const handleConfirm = (id: string) => {
    setHypotheses((prev) =>
      prev.map((h) => (h.id === id ? { ...h, status: "confirmed" } : h))
    );
  };

  const handleContest = (id: string) => {
    setHypotheses((prev) =>
      prev.map((h) =>
        h.id === id
          ? {
              ...h,
              status: "contested",
              contestedReason: "Contestado por engenheiro de campo: ensaio físico apontou tolerância dentro da norma.",
            }
          : h
      )
    );
  };

  const discardedHypotheses = [
    {
      code: "DESC-01",
      title: "Defeito de usinagem no alojamento do mancal",
      reason:
        "Descartada pelo relatório dimensional CMM-2024-08: todas as cotas e cilindricidade estão com desvio inferior a 0.003 mm.",
      date: "Descartada em Out/2024",
    },
    {
      code: "DESC-02",
      title: "Contaminação do lubrificante por água ou particulado",
      reason:
        "Descartada pela análise de óleo laboratorial conforme ISO 4406 (código de pureza 14/11 dentro do padrão aeroespacial).",
      date: "Descartada em Nov/2024",
    },
  ];

  return (
    <section id="investigate" className="py-20 sm:py-28 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            Capacidade Central 01
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            MINERVA INVESTIGATE
          </h2>
          <p className="mt-2 text-xl font-medium text-emerald-800 dark:text-emerald-300 font-sans">
            “Algo deu errado. O que sabemos sobre isso?”
          </p>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Pare de vasculhar dezenas de pastas. O Investigate encontra ocorrências
            semelhantes, relaciona sintomas a testes históricos, organiza hipóteses causais com
            suas respectivas evidências e mostra caminhos que já foram descartados.
          </p>
        </div>

        {/* Workbench Interactive Mockup */}
        <div className="mt-12 rounded-2xl border border-border/80 bg-card/70 shadow-lg overflow-hidden backdrop-blur-md">
          {/* Top incident bar */}
          <div className="p-4 sm:p-5 bg-muted/60 border-b border-border/70 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20">
                  INCIDENTE ATIVO
                </span>
                <span className="text-xs font-mono text-muted-foreground">
                  INV-0321 • Sistema: AX-400
                </span>
              </div>
              <h3 className="mt-1 text-base sm:text-lg font-semibold text-foreground tracking-tight">
                Superaquecimento do Mancal Dianteiro AX-400 após 40 minutos em carga plena
              </h3>
            </div>

            {/* Tabs for Active vs Discarded */}
            <div className="flex items-center gap-1.5 p-1 bg-background/80 rounded-lg border border-border/70 text-xs font-mono">
              <button
                onClick={() => setActiveTab("active")}
                className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                  activeTab === "active"
                    ? "bg-[#163F35] text-white shadow-xs font-medium dark:bg-[#1F5143]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Hipóteses Ativas ({hypotheses.length})
              </button>
              <button
                onClick={() => setActiveTab("discarded")}
                className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                  activeTab === "discarded"
                    ? "bg-[#163F35] text-white shadow-xs font-medium dark:bg-[#1F5143]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Hipóteses Já Descartadas ({discardedHypotheses.length})
              </button>
            </div>
          </div>

          {activeTab === "active" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
              {/* Left Column: Hypotheses Cards List */}
              <div className="lg:col-span-5 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-border/80 space-y-3 bg-muted/20">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-2">
                  <span>Hipóteses Classificadas por Suporte Físico</span>
                  <span>{hypotheses.length} analisadas</span>
                </div>

                {hypotheses.map((hyp) => {
                  const isSelected = selectedHypId === hyp.id;
                  const confidenceBadge =
                    hyp.confidenceType === "strong"
                      ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                      : hyp.confidenceType === "moderate"
                        ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30"
                        : "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30";

                  return (
                    <div
                      key={hyp.id}
                      onClick={() => setSelectedHypId(hyp.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer relative ${
                        isSelected
                          ? "bg-card border-[#163F35] dark:border-emerald-400 shadow-sm ring-1 ring-[#163F35]/20 dark:ring-emerald-400/20"
                          : "bg-card/50 border-border/70 hover:bg-card/90"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-muted-foreground">
                          {hyp.code}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono border ${confidenceBadge}`}
                          >
                            {hyp.confidenceLabel} ({hyp.confidence}% suporte)
                          </span>
                        </div>
                      </div>

                      <h4 className="mt-2 text-sm font-semibold text-foreground tracking-tight leading-snug">
                        {hyp.title}
                      </h4>

                      <div className="mt-3 flex items-center justify-between text-xs font-mono text-muted-foreground pt-2 border-t border-border/50">
                        <span className="flex items-center gap-1">
                          <FileText className="w-3 h-3 text-emerald-600" />
                          {hyp.evidenceCount} evidências vinculadas
                        </span>

                        {hyp.status === "confirmed" && (
                          <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-300 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Validada por Especialista
                          </span>
                        )}
                        {hyp.status === "contested" && (
                          <span className="flex items-center gap-1 text-rose-600 font-medium">
                            <XCircle className="w-3.5 h-3.5" /> Contestada
                          </span>
                        )}
                        {hyp.status === "pending" && (
                          <span className="text-muted-foreground">Aguardando Validação</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Reasoning, Evidences & Audit Actions */}
              <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  {/* Top Bar with actions */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border/70">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 rounded bg-[#163F35]/10 dark:bg-[#34D399]/10 text-[#163F35] dark:text-[#34D399] font-mono text-xs font-semibold">
                        {selectedHyp.code}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">
                        Confiança Causal: {selectedHyp.confidence}%
                      </span>
                    </div>

                    {/* Specialist Validation Actions */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleConfirm(selectedHyp.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono border transition-all cursor-pointer ${
                          selectedHyp.status === "confirmed"
                            ? "bg-emerald-600 text-white border-emerald-600"
                            : "bg-card border-border hover:bg-emerald-500/10 hover:border-emerald-500/40 text-foreground"
                        }`}
                      >
                        <ThumbsUp className="w-3 h-3" />
                        <span>Confirmar</span>
                      </button>
                      <button
                        onClick={() => handleContest(selectedHyp.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono border transition-all cursor-pointer ${
                          selectedHyp.status === "contested"
                            ? "bg-rose-600 text-white border-rose-600"
                            : "bg-card border-border hover:bg-rose-500/10 hover:border-rose-500/40 text-foreground"
                        }`}
                      >
                        <ThumbsDown className="w-3 h-3" />
                        <span>Contestar</span>
                      </button>
                    </div>
                  </div>

                  {/* Title and Reasoning */}
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground">
                      {selectedHyp.title}
                    </h3>
                    <div className="mt-3 p-3.5 rounded-xl bg-muted/40 border border-border/70 text-xs sm:text-sm text-foreground/90 leading-relaxed font-sans">
                      <p className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider mb-1">
                        Cadeia de Raciocínio Físico
                      </p>
                      {selectedHyp.reasoning}
                    </div>
                  </div>

                  {/* Evidence Cards */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2 flex items-center justify-between">
                      <span>Evidências Primárias Rastreadas ({selectedHyp.evidences.length})</span>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400">
                        100% Auditável
                      </span>
                    </h4>
                    <div className="space-y-2">
                      {selectedHyp.evidences.map((ev) => (
                        <div
                          key={ev.id}
                          className="p-3 rounded-lg border border-border/70 bg-card hover:border-[#163F35]/40 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-mono">
                            <span className="font-medium text-foreground flex items-center gap-1.5">
                              <FileText className="w-3.5 h-3.5 text-emerald-600" />
                              {ev.name}
                            </span>
                            <span className="text-muted-foreground text-[11px]">
                              {ev.page}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-muted-foreground italic leading-relaxed">
                            {ev.excerpt}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedHyp.contestedReason && (
                    <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs font-mono text-rose-700 dark:text-rose-300">
                      <strong>Nota de Contestação:</strong> {selectedHyp.contestedReason}
                    </div>
                  )}
                </div>

                {/* Bottom link to original document */}
                <div className="pt-4 border-t border-border/70 flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>Fonte física: Relatório Técnico assinado por Engenharia de Materiais</span>
                  <a
                    href="#evidence-first"
                    className="inline-flex items-center gap-1 text-[#163F35] dark:text-[#34D399] font-medium hover:underline"
                  >
                    <span>Ver no visualizador Evidence-First</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            /* Discarded Hypotheses View */
            <div className="p-6 sm:p-8 space-y-4">
              <div className="max-w-2xl">
                <h4 className="text-base font-semibold text-foreground">
                  Hipóteses Já Descartadas em Investigações Anteriores
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  A Minerva preserva o histórico de caminhos refutados para que os novos
                  engenheiros não percam semanas testando o que a empresa já sabe que não é a
                  causa.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {discardedHypotheses.map((item) => (
                  <div
                    key={item.code}
                    className="p-4 rounded-xl border border-border/80 bg-muted/30 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-semibold text-foreground">{item.code}</span>
                      <span className="text-rose-600 dark:text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded text-[10px] border border-rose-500/20">
                        Refutada com Laudo
                      </span>
                    </div>
                    <h5 className="text-sm font-semibold text-foreground">{item.title}</h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.reason}
                    </p>
                    <span className="text-[10px] font-mono text-muted-foreground block pt-1">
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
