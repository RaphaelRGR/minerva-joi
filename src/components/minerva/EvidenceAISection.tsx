import {
  FileText,
  Search,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Database,
  TrendingUp,
  Activity,
  Layers,
} from "lucide-react";

export function EvidenceAISection() {
  return (
    <section className="py-20 sm:py-28 border-b border-border/70 bg-card/40 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
            Transparência & Rigor Causal
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans leading-[1.12]">
            A Minerva não apenas alerta.
            <br />
            <span className="text-[#1D493B] dark:text-[#72B596]">
              Ela mostra exatamente por quê.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Em operações industriais, alertas sem explicação geram desconfiança e são ignorados.
            Cada ponto de ruptura apontado pela Minerva traz a cadeia física de raciocínio e
            as fontes exatas que comprovam o diagnóstico.
          </p>
        </div>

        {/* The 3-Column Evidence Pipeline Demonstration */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: The Insight */}
          <div className="p-6 rounded-2xl border border-border/80 bg-background flex flex-col justify-between space-y-4 shadow-xs">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-border/70">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#D36B63]">
                  01 • O Insight Operacional
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/10 text-rose-700 dark:text-rose-400 font-semibold border border-rose-500/20">
                  Gargalo Crítico
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground font-sans">
                “CMM 02 tornou-se o maior gargalo da linha de usinagem.”
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Peças usinadas no Torno CNC 04 acumulam até 14 dias em fila de espera metrológica
                antes de serem liberadas para montagem.
              </p>
            </div>

            <div className="pt-3 border-t border-border/60 text-[11px] font-mono text-muted-foreground">
              Impacto: 28% da capacidade total represada
            </div>
          </div>

          {/* Card 2: The Physical Reasons */}
          <div className="p-6 rounded-2xl border border-[#1D493B]/40 dark:border-[#72B596]/40 bg-[#1D493B]/5 dark:bg-[#72B596]/5 flex flex-col justify-between space-y-4 shadow-xs">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-border/70">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1D493B] dark:text-[#72B596]">
                  02 • Por que Isso Ocorreu?
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  4 fatores correlacionados
                </span>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs text-foreground font-mono">
                <li className="flex items-start gap-2">
                  <span className="text-[#D36B63] font-bold">1.</span>
                  <span>Fila média de espera subiu 34% nos últimos 60 dias.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D5A54A] font-bold">2.</span>
                  <span>Tempo de medição / peça aumentou de 28 min para 48 min devido à complexidade da nova carcaça.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D5A54A] font-bold">3.</span>
                  <span>Crescimento de 42% no volume de produção da família X.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#D36B63] font-bold">4.</span>
                  <span>Equipamento secundário (CMM 01) parado por falta de calibração há 90 dias.</span>
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-border/60 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] font-medium">
              Causa raiz: Não é falta de máquina; é fluxo metrológico
            </div>
          </div>

          {/* Card 3: The Verified Sources */}
          <div className="p-6 rounded-2xl border border-border/80 bg-background flex flex-col justify-between space-y-4 shadow-xs">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-border/70">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                  03 • Fontes Auditáveis
                </span>
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                  Zero Caixa-Preta
                </span>
              </div>
              <div className="mt-4 space-y-2 text-xs font-mono">
                <div className="p-2 rounded bg-muted/40 border border-border/70">
                  <span className="text-muted-foreground block text-[10px]">MES / APONTAMENTOS:</span>
                  <span className="text-foreground">Log de tempos de ciclo da CMM 02 (Turnos 1 e 2)</span>
                </div>
                <div className="p-2 rounded bg-muted/40 border border-border/70">
                  <span className="text-muted-foreground block text-[10px]">ERP CORPORATIVO:</span>
                  <span className="text-foreground">Ordens de produção OP-8814 e OP-8819</span>
                </div>
                <div className="p-2 rounded bg-muted/40 border border-border/70">
                  <span className="text-muted-foreground block text-[10px]">QUALIDADE:</span>
                  <span className="text-foreground">Relatório de Calibração Metrológica CAL-2026-04</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-border/60 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Diagnóstico validado com dados reais da fábrica</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
