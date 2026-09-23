import { useState } from "react";
import {
  FileText,
  Table,
  FolderTree,
  Mail,
  Layers,
  Database,
  Search,
  ArrowRight,
  Clock,
  UserX,
  RefreshCw,
  CheckCircle2,
  AlertOctagon,
  Network,
  Cpu,
} from "lucide-react";

export function ThePainSection() {
  const [activeTab, setActiveTab] = useState<"silos" | "solved">("silos");

  const silos = [
    { name: "PDFs & Manuais", icon: FileText, desc: "Normas, fichas técnicas e relatórios estáticos" },
    { name: "Planilhas Excel", icon: Table, desc: "Cálculos de carga, listas de materiais e parâmetros" },
    { name: "PLM & CAD", icon: Layers, desc: "Modelos 3D, revisões de peças e árvores de produto" },
    { name: "ERP & Ordens", icon: Database, desc: "Históricos de manutenção, peças trocadas e custos" },
    { name: "SharePoint & Pastas", icon: FolderTree, desc: "Documentos em diretórios com nomes esquecidos" },
    { name: "FMEA & Não-Conformidades", icon: AlertOctagon, desc: "Matrizes de risco em pastas isoladas" },
    { name: "E-mails de Engenheiros", icon: Mail, desc: "Decisões cruciais guardadas em caixas de entrada" },
    { name: "Cabeça das Pessoas", icon: UserX, desc: "Conhecimento tácito que vai embora com o especialista" },
  ];

  return (
    <section id="como-funciona" className="py-20 sm:py-28 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow & Title */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            O Problema Real da Engenharia
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans leading-[1.12]">
            Seu conhecimento existe.
            <br />
            <span className="text-muted-foreground font-normal">
              Só está fragmentado e desconectado.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Quando surge uma falha em campo ou uma alteração de projeto precisa ser aprovada,
            engenheiros gastam horas ou dias vasculhando sistemas distintos apenas para
            entender o que a empresa já descobriu no passado.
          </p>
        </div>

        {/* Visual Pain Grid: The Silos */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
          {silos.map((silo) => {
            const Icon = silo.icon;
            return (
              <div
                key={silo.name}
                className="group relative p-4 sm:p-5 rounded-xl border border-border/80 bg-card/50 hover:bg-card hover:border-[#163F35]/40 transition-all duration-300 shadow-xs"
              >
                <div className="p-2.5 rounded-lg bg-muted/60 text-muted-foreground group-hover:text-[#163F35] dark:group-hover:text-[#34D399] group-hover:bg-[#163F35]/10 dark:group-hover:bg-[#34D399]/10 w-fit transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="mt-3.5 text-sm font-semibold text-foreground font-sans">
                  {silo.name}
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  {silo.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Contrast Breakdown Card: The Reality of Engineering Hours */}
        <div className="mt-10 rounded-2xl border border-border/80 bg-muted/30 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                O Custo da Reconstrução de Contexto
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
                Muito desse trabalho não é engenharia nova. É reconstrução de contexto.
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Cada anomalia técnica reinicia uma corrida manual: perguntar quem liderou
                o projeto em 2022, procurar relatórios de teste com nomes crípticos e torcer
                para que o especialista sênior ainda esteja na empresa.
              </p>
              <div className="pt-2 text-xs font-mono text-rose-600 dark:text-rose-400 flex items-center gap-2">
                <Clock className="w-4 h-4 shrink-0" />
                <span>Média industrial: até 35% do tempo de engenharia é gasto procurando dados técnicos.</span>
              </div>
            </div>

            {/* The Before vs After flow */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Box 1: Sem a Minerva */}
              <div className="p-5 rounded-xl border border-rose-500/30 bg-rose-500/5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-rose-700 dark:text-rose-400 uppercase">
                  <AlertOctagon className="w-4 h-4" />
                  <span>Sem a Minerva</span>
                </div>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-mono">•</span>
                    <span>84 documentos consultados manualmente</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-mono">•</span>
                    <span>6 sistemas desconectados (ERP, PLM, Pastas)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-mono">•</span>
                    <span>3 especialistas interrompidos em outras tarefas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-mono">•</span>
                    <span>Dias para reconstruir decisões já tomadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-rose-500 font-mono">•</span>
                    <span>Quando o engenheiro sai, o contexto desaparece</span>
                  </li>
                </ul>
              </div>

              {/* Box 2: Com a Minerva */}
              <div className="p-5 rounded-xl border border-emerald-500/40 bg-emerald-500/5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 uppercase">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Com a Minerva</span>
                </div>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-mono">✓</span>
                    <span>Company Graph vivo e conectado em tempo real</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-mono">✓</span>
                    <span>Casos semelhantes e anomalias correlacionadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-mono">✓</span>
                    <span>Hipóteses técnicas pré-estruturadas com evidências</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-mono">✓</span>
                    <span>Rastreabilidade até a página original do teste</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 font-mono">✓</span>
                    <span>Memória técnica permanente pertencente à empresa</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
