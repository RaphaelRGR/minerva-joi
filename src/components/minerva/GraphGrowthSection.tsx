import {
  Layers,
  ArrowRight,
  TrendingUp,
  Cpu,
  Building2,
  Globe,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export function GraphGrowthSection() {
  const steps = [
    {
      level: "01",
      title: "1 Produto e 1 Problema Real",
      desc: "Comece pela linha crítica onde o tempo de investigação mais custa caro. Alimente os manuais, FMEA e os últimos 10 relatórios de teste.",
      highlight: "Piloto focado • Retorno imediato",
    },
    {
      level: "02",
      title: "Família de Produtos",
      desc: "Conecte produtos correlatos que compartilham componentes, fornecedores e normas técnicas. O conhecimento começa a cruzar fronteiras.",
      highlight: "Reutilização de componentes",
    },
    {
      level: "03",
      title: "Unidade / Planta Operacional",
      desc: "Integre manutenção, qualidade de fábrica e ensaios de recebimento ao mesmo grafo de confiabilidade da engenharia de desenvolvimento.",
      highlight: "Fábrica e P&D conectados",
    },
    {
      level: "04",
      title: "Engenharia Corporativa",
      desc: "Múltiplas plantas industriais passam a consultar a mesma memória viva, acabando com silos geográficos e equipes reinventando a roda.",
      highlight: "Sinergia multi-planta",
    },
    {
      level: "05",
      title: "A Empresa Inteira",
      desc: "Decisões de suprimentos, garantias de campo e compliance operam com base na mesma verdade técnica rastreável.",
      highlight: "Memória Técnica Unificada",
    },
  ];

  return (
    <section className="py-20 sm:py-28 border-b border-border/70 bg-card/40 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header with Big Quote */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            Adoção Sem Fricção
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            O Company Graph cresce com a sua empresa.
          </h2>

          {/* Prominent Quote Callout */}
          <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#163F35]/15 to-[#163F35]/5 dark:from-[#1F5143]/30 dark:to-[#1F5143]/10 border border-[#163F35]/30 dark:border-emerald-500/30">
            <p className="text-xl sm:text-2xl font-medium text-foreground tracking-tight font-sans italic">
              “Comece por um produto e um problema.
              <br />
              O conhecimento cresce a cada investigação.”
            </p>
            <p className="mt-3 text-xs sm:text-sm text-muted-foreground font-mono">
              Não tente mapear toda a sua empresa no primeiro dia. A Minerva constrói valor desde o primeiro incidente.
            </p>
          </div>
        </div>

        {/* 5-Step Growth Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {steps.map((item, idx) => (
            <div
              key={item.level}
              className="p-5 rounded-xl border border-border/80 bg-background/80 flex flex-col justify-between space-y-3 hover:border-[#163F35]/40 transition-all shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-muted-foreground">
                    Fase {item.level}
                  </span>
                  {idx === 0 && (
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 uppercase font-semibold">
                      Ponto de Partida
                    </span>
                  )}
                </div>
                <h4 className="mt-2 text-base font-semibold text-foreground font-sans leading-snug">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-border/60 text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                {item.highlight}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
