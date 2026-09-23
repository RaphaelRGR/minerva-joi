import {
  TrendingDown,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  DollarSign,
  Clock,
  Zap,
} from "lucide-react";

export function EconomicImpactSection({ onOpenDiagnostic }: { onOpenDiagnostic?: () => void }) {
  return (
    <section className="py-20 sm:py-28 border-b border-border/70 bg-card/30 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
            Retorno sobre o Investimento
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans leading-[1.12]">
            Cada ponto de ruptura evitado
            <br />
            <span className="text-[#1D493B] dark:text-[#72B596]">
              preserva capacidade, receita e tempo.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            A Minerva gera retorno financeiro direto ao evitar que pequenos desvios em
            fornecedores ou gargalos de usinagem se transformem em paradas de fábrica e perda de clientes.
          </p>
        </div>

        {/* 3 Pillars: Reduzir / Aumentar / Preservar */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Col 1: REDUZIR */}
          <div className="p-6 sm:p-7 rounded-2xl border border-rose-500/30 bg-rose-500/5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-rose-500/20">
              <span className="font-mono text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-wider">
                Reduzir Custos & Riscos
              </span>
              <TrendingDown className="w-5 h-5 text-rose-600" />
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-foreground">
              <li className="flex items-start gap-2.5">
                <span className="text-rose-500 font-bold">•</span>
                <span><strong>Paradas Não Programadas:</strong> Menos horas de fábrica parada por falhas de componentes críticos.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-500 font-bold">•</span>
                <span><strong>Retrabalho & Refugos:</strong> Eliminação de peças usinadas fora de tolerância por desgaste precoce.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-500 font-bold">•</span>
                <span><strong>Atrasos Contratuais:</strong> Fim das multas por estouro de prazo de entrega.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-500 font-bold">•</span>
                <span><strong>Estoques de Pânico:</strong> Compras emergenciais de peças a preços inflacionados.</span>
              </li>
            </ul>
          </div>

          {/* Col 2: AUMENTAR */}
          <div className="p-6 sm:p-7 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20">
              <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
                Aumentar Eficiência
              </span>
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-foreground">
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Disponibilidade Real:</strong> Máquinas com manutenção preditiva focada e trocas programadas.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Capacidade Efetiva:</strong> Destravamento de gargalos como aprovação de engenharia e inspeção.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Produtividade Técnica:</strong> Engenheiros gastam menos tempo procurando dados e mais tempo produzindo.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-emerald-600 font-bold">•</span>
                <span><strong>Previsibilidade Operacional:</strong> Cumprimento com folga das metas de faturamento mensal.</span>
              </li>
            </ul>
          </div>

          {/* Col 3: PRESERVAR */}
          <div className="p-6 sm:p-7 rounded-2xl border border-border/80 bg-card space-y-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-border/60">
              <span className="font-mono text-xs font-bold text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
                Preservar Capital Intelectual
              </span>
              <ShieldCheck className="w-5 h-5 text-[#1D493B] dark:text-[#72B596]" />
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-foreground">
              <li className="flex items-start gap-2.5">
                <span className="text-[#1D493B] dark:text-[#72B596] font-bold">•</span>
                <span><strong>Memória Operacional:</strong> O conhecimento tácito dos especialistas seniores fica gravado no grafo.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#1D493B] dark:text-[#72B596] font-bold">•</span>
                <span><strong>Histórico de Decisões:</strong> Registro de por que cada ajuste ou alteração foi aprovada no passado.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#1D493B] dark:text-[#72B596] font-bold">•</span>
                <span><strong>Curva de Aprendizado:</strong> Novos operadores e engenheiros atingem produtividade plena mais rápido.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#1D493B] dark:text-[#72B596] font-bold">•</span>
                <span><strong>Continuidade do Negócio:</strong> A empresa opera de forma estável mesmo em trocas de liderança.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
