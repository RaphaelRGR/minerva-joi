import {
  Wrench,
  Cpu,
  Factory,
  Truck,
  Briefcase,
  ShieldCheck,
  ArrowRight,
  AlertTriangle,
  Layers,
  Network,
} from "lucide-react";

export function SilosProblemSection() {
  const silos = [
    { name: "Manutenção", icon: Wrench, desc: "Histórico de OS, quebras anteriores e ordens no CMMS", role: "Sabe quando quebrou" },
    { name: "Engenharia", icon: Cpu, desc: "Desenhos técnicos, tolerâncias e revisões de projeto", role: "Sabe como deveria ser" },
    { name: "Produção", icon: Factory, desc: "Apontamentos de turno, tempos de setup e paradas", role: "Sente o atraso no chão de fábrica" },
    { name: "Suprimentos", icon: Truck, desc: "Lead time de fornecedores, estoques e compras", role: "Sabe quanto demora a peça" },
    { name: "Qualidade", icon: ShieldCheck, desc: "Inspeção CMM, relatórios de não-conformidade e FMEA", role: "Sabe onde estão os desvios" },
    { name: "Gestão / Diretoria", icon: Briefcase, desc: "Prazos contratuais, faturamento e carteira de pedidos", role: "Responde ao cliente final" },
  ];

  return (
    <section className="py-20 sm:py-28 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
            A Causa Raiz da Fragilidade
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans leading-[1.12]">
            As áreas da sua empresa funcionam juntas.
            <br />
            <span className="text-muted-foreground font-normal">
              Os dados, nem sempre.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Cada departamento possui dados e ferramentas próprias. Mas nenhuma área enxerga
            a cadeia inteira de dependências que conecta um fornecedor atrasado a uma quebra de máquina e uma multa contratual.
          </p>
        </div>

        {/* Silos Visual Grid */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {silos.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.name}
                className="p-4 rounded-xl border border-border/80 bg-card/70 hover:border-[#1D493B]/40 transition-all shadow-xs flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="p-2 rounded-lg bg-muted/60 text-[#1D493B] dark:text-[#72B596] w-fit">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-foreground font-sans">
                    {s.name}
                  </h4>
                  <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">
                    {s.desc}
                  </p>
                </div>
                <div className="pt-2 border-t border-border/60 text-[10px] font-mono text-[#1D493B] dark:text-[#72B596] font-medium">
                  {s.role}
                </div>
              </div>
            );
          })}
        </div>

        {/* Anchor Concept Box: A problem rarely starts where it appears */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl border border-border/80 bg-muted/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#D36B63] font-bold">
                Princípio Operacional Minerva
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-foreground font-sans">
                “Um problema raramente começa onde ele aparece.”
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Quando a entrega ao cliente atrasa, a reclamação cai na expedição. Mas a causa real
                pode ter nascido 60 dias antes em um fornecedor exclusivo, passado por 11 dias em fila de engenharia
                ou acumulado em uma máquina sem redundância.
              </p>
            </div>

            {/* Cascade Flow Diagram */}
            <div className="lg:col-span-7 p-5 rounded-xl border border-border/80 bg-background space-y-3 text-xs font-mono">
              <span className="text-[10px] uppercase text-muted-foreground block">
                Exemplo de Propagação Invisível de Atraso:
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-muted-foreground text-[11px]">
                <span className="p-1.5 rounded bg-muted border border-border text-foreground font-semibold">
                  Fornecedor (+22 dias)
                </span>
                <span className="text-[#1D493B] font-bold">→</span>
                <span className="p-1.5 rounded bg-muted border border-border text-foreground font-semibold">
                  Fila de Engenharia (11 dias)
                </span>
                <span className="text-[#1D493B] font-bold">→</span>
                <span className="p-1.5 rounded bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-400 font-semibold">
                  Torno CNC 04 (Ativo Único)
                </span>
                <span className="text-[#1D493B] font-bold">→</span>
                <span className="p-1.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 font-semibold">
                  Fila CMM 02
                </span>
                <span className="text-[#1D493B] font-bold">→</span>
                <span className="p-1.5 rounded bg-rose-500/10 border border-rose-500/40 text-[#D36B63] font-bold">
                  Atraso de Entrega ao Cliente
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground pt-1">
                A Minerva conecta esses elos em um único mapa relacional vivo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
