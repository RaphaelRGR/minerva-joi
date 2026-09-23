import {
  Compass,
  ArrowRight,
  Globe2,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  Network,
  Factory,
} from "lucide-react";

export function LongTermVisionSection() {
  const roadmap = [
    {
      phase: "Hoje",
      status: "Disponível na Plataforma",
      statusColor: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
      title: "Memória Técnica & Análise de Falhas",
      items: [
        "Company Graph de produtos, falhas e testes",
        "Minerva Investigate: da anomalia ao contexto em minutos",
        "Minerva Impact: dependências sistêmicas antes de aprovar ECOs",
        "Rastreabilidade Evidence-First auditável",
      ],
    },
    {
      phase: "Próxima Etapa",
      status: "Em Implementação",
      statusColor: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30",
      title: "Engenharia Preditiva & Inteligência de Cadeia",
      items: [
        "Monitoramento contínuo de requisitos de conformidade",
        "Supplier Intelligence: histórico de qualidade por fornecedor",
        "Conexão direta de telemetria IoT com o grafo causal",
        "Sugestão inteligente de protocolos de ensaios de bancada",
      ],
    },
    {
      phase: "Visão de Futuro",
      status: "Minerva Network",
      statusColor: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-500/30",
      title: "Rede de Capacidades Industriais",
      items: [
        "Publicação opcional de capacidades não-confidenciais",
        "Mapeamento de processos dominados, materiais e maquinário",
        "Descoberta de fornecedores qualificados por histórico comprovado",
        "Conexões operacionais seguras entre ecossistemas industriais",
      ],
    },
  ];

  return (
    <section className="py-20 sm:py-28 border-b border-border/70 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            Visão de Longo Prazo
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            Construindo a infraestrutura definitiva da inteligência de engenharia.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Resolvemos uma dor imediata e custosa hoje: o tempo perdido reconstruindo contexto técnico.
            Mas nossa arquitetura foi desenhada para se expandir até transformar a forma como empresas
            industriais colaboram e operam.
          </p>
        </div>

        {/* 3 Horizon Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {roadmap.map((card) => (
            <div
              key={card.phase}
              className="p-6 sm:p-7 rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xs flex flex-col justify-between space-y-6 hover:border-[#163F35]/40 transition-all shadow-xs"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                    {card.phase}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono border font-medium ${card.statusColor}`}>
                    {card.status}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground font-sans tracking-tight">
                  {card.title}
                </h3>

                <ul className="space-y-2.5 pt-2 border-t border-border/60">
                  {card.items.map((it) => (
                    <li key={it} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                      <span className="text-[#163F35] dark:text-[#34D399] font-mono font-bold mt-0.5">
                        ›
                      </span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {card.phase === "Visão de Futuro" && (
                <div className="p-3 rounded-lg bg-muted/40 border border-border/60 text-[11px] font-mono text-muted-foreground">
                  * A Minerva Network será estritamente voluntária e restrita a dados públicos de capacidade industrial.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
