import {
  Layers,
  ArrowRight,
  TrendingUp,
  Building2,
  Globe2,
  CheckCircle2,
  Compass,
} from "lucide-react";

export function MapGrowthAndVisionSection({ onOpenDiagnostic }: { onOpenDiagnostic?: () => void }) {
  const steps = [
    {
      level: "01",
      title: "Uma Linha ou Ativo Crítico",
      desc: "Comece pelo equipamento ou linha onde uma parada custa mais caro. Mapeie dependências e colete os primeiros dados.",
    },
    {
      level: "02",
      title: "Uma Célula de Manufatura",
      desc: "Conecte as máquinas a montante e a jusante, os operadores de setup e a inspeção metrológica imediata.",
    },
    {
      level: "03",
      title: "Uma Fábrica Inteira",
      desc: "Integre manutenção, engenharia de produto, almoxarifado e suprimentos no mesmo Operational Graph unificado.",
    },
    {
      level: "04",
      title: "Múltiplas Unidades",
      desc: "Cruze dados de diferentes plantas industriais para identificar quebras comuns e fornecedores compartilhados.",
    },
    {
      level: "05",
      title: "Toda a Empresa",
      desc: "A diretoria corporativa passa a ter visão consolidada de riscos operacionais e capacidade disponível em tempo real.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 border-b border-border/70 bg-card/40 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section 12: Crescimento do Mapa */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
            Escala Progressiva
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans leading-[1.12]">
            Comece pequeno.
            <br />
            <span className="text-[#1D493B] dark:text-[#72B596]">
              A Minerva cresce junto com a sua operação.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Não tente mapear toda a sua indústria no primeiro dia. Escolha a linha que mais
            preocupa sua diretoria, elimine o primeiro ponto de ruptura e expanda o mapa organicamente.
          </p>
        </div>

        {/* 5 Growth Steps */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {steps.map((st, idx) => (
            <div
              key={st.level}
              className="p-5 rounded-xl border border-border/80 bg-background/80 flex flex-col justify-between space-y-3 hover:border-[#1D493B]/40 transition-all shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono font-bold text-muted-foreground">
                  <span>Passo {st.level}</span>
                  {idx === 0 && (
                    <span className="px-1.5 py-0.2 rounded text-[9px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 uppercase">
                      Início
                    </span>
                  )}
                </div>
                <h4 className="mt-2 text-sm sm:text-base font-semibold text-foreground font-sans">
                  {st.title}
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  {st.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Section 13: Visão Futura Sóbria */}
        <div className="mt-16 p-6 sm:p-8 rounded-2xl border border-border/80 bg-muted/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold">
                Evolução Tecnológica Sóbria
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-foreground font-sans">
                Onde estamos hoje e para onde vamos.
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Não prometemos ficção científica. Hoje entregamos visibilidade real de fragilidades
                e dependências operacionais. No futuro, o Operational Graph conectará ecossistemas industriais inteiros.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1">
                <span className="text-[#1D493B] dark:text-[#72B596] font-bold block">
                  HOJE NA MINERVA
                </span>
                <p className="text-muted-foreground text-[11px]">
                  Mapeamento de dependências, identificação de pontos de ruptura, gargalos de fluxo e recomendação focada de sensoriamento.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1">
                <span className="text-muted-foreground font-bold block">
                  EVOLUÇÃO FUTURA
                </span>
                <p className="text-muted-foreground text-[11px]">
                  Inteligência preditiva avançada de processo, rede voluntária de capacidades entre fornecedores e otimização autônoma de OTD.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
