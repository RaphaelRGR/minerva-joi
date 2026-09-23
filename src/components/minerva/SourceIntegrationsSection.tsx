import {
  Database,
  Layers,
  FileSpreadsheet,
  FileText,
  Cpu,
  Activity,
  Server,
  Network,
  CheckCircle2,
} from "lucide-react";

export function SourceIntegrationsSection() {
  const sources = [
    { name: "ERP", desc: "SAP, Totvs, Oracle, Protheus", tag: "Custos & Pedidos" },
    { name: "MES", desc: "Apontamentos de chão de fábrica e paradas", tag: "Turnos & OEE" },
    { name: "SCADA & CLP", desc: "Sinais de automação e telemetria de linha", tag: "Automação" },
    { name: "PLM & CAD", desc: "Árvores de produto e revisões de engenharia", tag: "Projeto" },
    { name: "CMMS / Manutenção", desc: "Ordens de serviço e planos preventivos", tag: "Confiabilidade" },
    { name: "Sensores IoT", desc: "Vibração, temperatura, corrente e pressão", tag: "Tempo Real" },
    { name: "Planilhas Excel", desc: "Controles locais, parâmetros e setups", tag: "Dados Práticos" },
    { name: "PDFs & Laudos", desc: "Manuais de máquinas e relatórios de ensaio", tag: "Engenharia" },
  ];

  return (
    <section id="fontes" className="py-20 sm:py-28 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
            Interoperabilidade Sem Migração
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans leading-[1.12]">
            A Minerva não substitui os seus sistemas.
            <br />
            <span className="text-[#1D493B] dark:text-[#72B596]">
              Ela conecta o conhecimento espalhado entre eles.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Sua empresa não precisa de mais um software para lançar dados manuais.
            A Minerva conecta-se às fontes que seus operadores e engenheiros já utilizam diariamente,
            construindo o Operational Graph sem fricção.
          </p>
        </div>

        {/* Source Cards Grid */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {sources.map((s) => (
            <div
              key={s.name}
              className="p-4 sm:p-5 rounded-xl border border-border/80 bg-card/70 hover:border-[#1D493B]/40 transition-all shadow-xs space-y-2 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-foreground text-sm">{s.name}</span>
                  <span className="px-1.5 py-0.5 rounded bg-muted/60 text-[9px] text-muted-foreground">
                    {s.tag}
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </div>
              <div className="pt-2 text-[10px] font-mono text-[#1D493B] dark:text-[#72B596]">
                Conexão nativa / API
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 p-5 rounded-xl border border-border/80 bg-muted/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <div className="flex items-center gap-2 text-foreground">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Seus sistemas atuais continuam operando normalmente. A Minerva agrega a camada de inteligência relacional.</span>
          </div>
          <span className="font-semibold text-[#1D493B] dark:text-[#72B596] shrink-0">
            Implantação típica em 14 dias
          </span>
        </div>
      </div>
    </section>
  );
}
