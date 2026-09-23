import { useState } from "react";
import {
  Briefcase,
  Wrench,
  TrendingDown,
  Clock,
  ShieldAlert,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Database,
  Activity,
  Cpu,
} from "lucide-react";

export function DualPersonaSection({ onOpenDiagnostic }: { onOpenDiagnostic?: () => void }) {
  const [activePersona, setActivePersona] = useState<"gestor" | "operacao">("gestor");

  return (
    <section className="py-20 sm:py-28 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
              Visão Executiva & Chão de Fábrica
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans leading-[1.12]">
              Da sala de diretoria
              <br />
              <span className="text-muted-foreground font-normal">
                à linha de produção.
              </span>
            </h2>
          </div>

          {/* Toggle Button */}
          <div className="flex items-center gap-2 p-1.5 rounded-xl border border-border/80 bg-muted/40 shrink-0">
            <button
              onClick={() => setActivePersona("gestor")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activePersona === "gestor"
                  ? "bg-[#1D493B] text-white shadow-sm dark:bg-[#2D6653]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Visão para o Gestor / Diretor</span>
            </button>
            <button
              onClick={() => setActivePersona("operacao")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                activePersona === "operacao"
                  ? "bg-[#1D493B] text-white shadow-sm dark:bg-[#2D6653]"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Wrench className="w-4 h-4" />
              <span>Visão para Quem Opera</span>
            </button>
          </div>
        </div>

        {/* Viewport Box */}
        <div className="mt-12 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-md overflow-hidden shadow-xl">
          {activePersona === "gestor" ? (
            /* GESTOR / DIRETOR VIEW */
            <div className="p-6 sm:p-8 lg:p-10 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-border/80">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-semibold text-foreground tracking-tight">
                      Painel Executivo de Risco & Capacidade Operacional
                    </h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                      Ambiente Demonstrativo • Asteron Industries
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Métricas de risco sistêmico, gargalos ativos e ROI das ações de mitigação.
                  </p>
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  Status: 5 pontos críticos monitorados
                </span>
              </div>

              {/* 4 Cards Executivos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-xl border border-border/70 bg-background/80 space-y-2">
                  <span className="text-xs font-mono text-muted-foreground block">Custo Evitado Estimado</span>
                  <div className="text-3xl font-bold font-mono text-emerald-700 dark:text-emerald-300">
                    R$ 380.000
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Em quebras críticas evitadas no CNC 04 e atrasos de lote.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border/70 bg-background/80 space-y-2">
                  <span className="text-xs font-mono text-muted-foreground block">Horas Recuperadas</span>
                  <div className="text-3xl font-bold font-mono text-foreground">
                    1.420h
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Redução de tempo em setups desnecessários e aprovações retidas.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border/70 bg-background/80 space-y-2">
                  <span className="text-xs font-mono text-muted-foreground block">Pontos de Ruptura Ativos</span>
                  <div className="text-3xl font-bold font-mono text-[#D36B63]">
                    5 ativos
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Sob monitoramento com planos de contingência em execução.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border/70 bg-background/80 space-y-2">
                  <span className="text-xs font-mono text-muted-foreground block">Capacidade Recuperada</span>
                  <div className="text-3xl font-bold font-mono text-emerald-700 dark:text-emerald-300">
                    +19%
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Destravamento da fila metrológica na CMM 02.
                  </p>
                </div>
              </div>

              {/* Perguntas que o Gestor responde */}
              <div className="p-6 rounded-xl border border-border/80 bg-muted/20 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block font-bold">
                  Perguntas Críticas que a Diretoria Responde em Minutos:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-card border border-border/60 text-xs space-y-1">
                    <strong className="text-foreground font-sans block text-sm">
                      “Onde essa operação pode quebrar este mês?”
                    </strong>
                    <p className="text-muted-foreground leading-relaxed">
                      A Minerva aponta os ativos com maior criticidade de carga e menor redundância física.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-card border border-border/60 text-xs space-y-1">
                    <strong className="text-foreground font-sans block text-sm">
                      “Qual dependência de fornecedor traz maior risco?”
                    </strong>
                    <p className="text-muted-foreground leading-relaxed">
                      Identifica insumos de fornecedor único com histórico recente de dilatação de lead time.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-card border border-border/60 text-xs space-y-1">
                    <strong className="text-foreground font-sans block text-sm">
                      “Onde vale a pena investir em novos sensores?”
                    </strong>
                    <p className="text-muted-foreground leading-relaxed">
                      Mostra exatamente os nós do grafo onde a falta de observabilidade ameaça mais a produção.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* OPERAÇÃO (ENGENHARIA / MANUTENÇÃO / PRODUÇÃO) */
            <div className="p-6 sm:p-8 lg:p-10 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-border/80">
                <div>
                  <h3 className="text-xl font-semibold text-foreground tracking-tight">
                    Cockpit Operacional: Engenharia, Manutenção & Qualidade
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Respostas diretas para as dúvidas diárias de quem está no chão de fábrica e na bancada técnica.
                  </p>
                </div>
                <span className="px-2 py-1 rounded text-xs font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  Modo Operação Ativo
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-xl border border-border/80 bg-background/80 space-y-3">
                  <div className="p-2 rounded-lg bg-[#1D493B]/10 dark:bg-[#72B596]/10 text-[#1D493B] dark:text-[#72B596] w-fit">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-semibold text-foreground">
                    “Qual máquina precisa de atenção hoje?”
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    A Minerva prioriza as intervenções de manutenção pelo impacto sistêmico do ativo,
                    e não apenas pela ordem cronológica de abertura de chamado.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border/80 bg-background/80 space-y-3">
                  <div className="p-2 rounded-lg bg-[#1D493B]/10 dark:bg-[#72B596]/10 text-[#1D493B] dark:text-[#72B596] w-fit">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-semibold text-foreground">
                    “Por que este lote está atrasando?”
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Rastreie o caminho do pedido através de compras, fila de engenharia, usinagem e inspeção
                    para identificar o nó que está segurando o fluxo.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border/80 bg-background/80 space-y-3">
                  <div className="p-2 rounded-lg bg-[#1D493B]/10 dark:bg-[#72B596]/10 text-[#1D493B] dark:text-[#72B596] w-fit">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-semibold text-foreground">
                    “Se trocarmos de peça, o que muda?”
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Simule alterações de engenharia (ECOs) e veja instantaneamente o impacto em tolerâncias,
                    ferramentas de corte e testes de homologação.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
