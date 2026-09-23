import {
  Cpu,
  Layers,
  Activity,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sliders,
} from "lucide-react";

export function LegacyMachinesSection({ onOpenDiagnostic }: { onOpenDiagnostic?: () => void }) {
  const phases = [
    {
      step: "01",
      title: "Sem Dados / Máquinas Legadas",
      badge: "Início Imediato",
      headline: "A Minerva entende a criticidade estrutural mesmo antes dos sensores.",
      items: [
        "Mapeamento de dependências e produtos afetados",
        "Análise de histórico de manutenção no ERP / CMMS",
        "Identificação de ausência de redundância",
        "Detecção de peças com lead time longo",
      ],
      tagline: "Você já descobre onde a operação é frágil no dia 1.",
    },
    {
      step: "02",
      title: "Com Dados Direcionados",
      badge: "Sensoriamento Inteligente",
      headline: "Recomendamos exatamente onde e o que medir.",
      items: [
        "Sensor de vibração e temperatura no mancal crítico",
        "Monitoramento de corrente elétrica e pressão",
        "Contagem de ciclos e horas em carga real",
        "Zero desperdício com sensores em ativos secundários",
      ],
      tagline: "Sensoriamento focado apenas onde o ROI é garantido.",
    },
    {
      step: "03",
      title: "Com Histórico Integrado",
      badge: "Padrões Operacionais",
      headline: "A Minerva correlaciona telemetria com contexto do processo.",
      items: [
        "Cruzamento de anomalias com lotes e operadores",
        "Identificação de desgastes antes da quebra",
        "Correlação entre tipo de material usinado e vibração",
      ],
      tagline: "Da observação passiva à detecção de desvios.",
    },
    {
      step: "04",
      title: "Com Aprendizado Contínuo",
      badge: "Previsibilidade & Priorização",
      headline: "A memória da sua empresa trabalha a favor da produção.",
      items: [
        "Alertas preventivos com recomendação de ação",
        "Priorização de investimentos em novos equipamentos",
        "Transferência contínua de conhecimento operacional",
      ],
      tagline: "A operação se torna progressivamente antifrágil.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Punchline */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
            Tese das Máquinas Legadas
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            Não precisamos começar sabendo tudo.
          </h2>
          <p className="mt-2 text-xl font-medium text-[#1D493B] dark:text-[#72B596] font-sans">
            Começamos entendendo onde a operação é crítica. A observabilidade cresce onde gera mais valor.
          </p>

          <div className="mt-6 p-4 rounded-xl bg-muted/40 border border-border/80 max-w-2xl">
            <p className="text-sm font-semibold text-foreground font-sans italic">
              “Nós não começamos instalando sensores em tudo. Primeiro descobrimos onde realmente vale medir.”
            </p>
          </div>
        </div>

        {/* 4 Evolutionary Phases */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((ph) => (
            <div
              key={ph.step}
              className="p-6 rounded-2xl border border-border/80 bg-card/70 backdrop-blur-xs flex flex-col justify-between hover:border-[#1D493B]/50 transition-all shadow-xs space-y-4"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <span className="font-mono text-xs font-bold text-muted-foreground">
                    FASE {ph.step}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#1D493B]/10 dark:bg-[#72B596]/15 text-[#1D493B] dark:text-[#72B596] border border-[#1D493B]/20 font-semibold">
                    {ph.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-base sm:text-lg font-semibold text-foreground font-sans">
                  {ph.title}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {ph.headline}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-muted-foreground">
                  {ph.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-[#1D493B] dark:text-[#72B596] font-mono font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-border/60 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] font-medium">
                {ph.tagline}
              </div>
            </div>
          ))}
        </div>

        {/* Example Callout */}
        <div className="mt-10 p-5 rounded-xl border border-border/80 bg-background flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2.5 text-foreground">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              Exemplo real: Um compressor de 1998 sem conectividade foi identificado como ponto de ruptura.
              Com apenas 2 sensores de R$ 800, eliminou-se o risco de queda total da fábrica.
            </span>
          </div>
          <button
            onClick={onOpenDiagnostic}
            className="inline-flex items-center gap-1.5 text-[#1D493B] dark:text-[#72B596] font-bold hover:underline shrink-0 cursor-pointer"
          >
            <span>Mapear ativos da minha empresa</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
