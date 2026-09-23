import {
  Clock,
  RotateCcw,
  UserCheck,
  FileCheck2,
  Zap,
  Repeat,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export function EnterpriseValueSection() {
  const values = [
    {
      icon: Clock,
      title: "Menos tempo reconstruindo contexto",
      description:
        "Reduz drasticamente as horas que engenheiros gastam procurando arquivos, comparando revisões e tentando entender o que já foi decidido em anos anteriores.",
    },
    {
      icon: RotateCcw,
      title: "Fim das investigações duplicadas",
      description:
        "Equipes param de investigar do zero anomalias que outras unidades ou projetos já resolveram ou descartaram no passado.",
    },
    {
      icon: UserCheck,
      title: "Preservação do capital intelectual",
      description:
        "O conhecimento técnico e as decisões críticas dos seus melhores especialistas deixam de ficar apenas na cabeça deles e se tornam memória perene da empresa.",
    },
    {
      icon: FileCheck2,
      title: "Decisões de engenharia rastreáveis",
      description:
        "Cada aprovação técnica, alteração de projeto ou descarte de hipótese fica ancorado em fontes físicas, pronto para auditorias e clientes rigorosos.",
    },
    {
      icon: Zap,
      title: "Velocidade e segurança em alterações (ECOs)",
      description:
        "Mapeamento instantâneo do impacto sistêmico antes de aprovar novas peças, evitando retrabalhos dispendiosos e paradas de linha de montagem.",
    },
    {
      icon: Repeat,
      title: "Reutilização de aprendizado entre plantas",
      description:
        "Conecte o aprendizado técnico de diferentes plantas, equipes de P&D e operações de campo em um único repositório relacional inteligente.",
    },
  ];

  return (
    <section className="py-20 sm:py-28 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            Impacto no Negócio
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            Conhecimento acumulado deve
            <br />
            <span className="text-muted-foreground font-normal">
              gerar retorno acumulado.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Empresas industriais investem milhões em testes, falhas e certificações.
            A Minerva transforma esse histórico disperso em uma vantagem competitiva real e reutilizável.
          </p>
        </div>

        {/* 6 Value Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="p-6 rounded-2xl border border-border/80 bg-card/60 hover:bg-card hover:border-[#163F35]/40 transition-all shadow-xs space-y-3"
              >
                <div className="p-2.5 rounded-lg bg-muted/60 text-[#163F35] dark:text-[#34D399] w-fit">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-foreground font-sans">
                  {v.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {v.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
