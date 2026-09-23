import { ArrowRight, Play, ShieldAlert, Activity } from "lucide-react";
import { OperationalGraph } from "./OperationalGraph";

interface HeroSectionProps {
  onOpenDiagnostic?: (source?: string) => void;
}

export function HeroSection({ onOpenDiagnostic }: HeroSectionProps) {
  return (
    <section className="relative pt-10 sm:pt-14 pb-16 sm:pb-24 border-b border-border/70 overflow-hidden">
      {/* Background Soft Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none opacity-30 dark:opacity-20 flex justify-center">
        <div className="w-[800px] h-[300px] rounded-full bg-gradient-to-r from-[#1D493B]/40 via-[#2D6653]/30 to-[#72B596]/20 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Eyebrow Badge */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/15 border border-[#1D493B]/20 dark:border-[#72B596]/30 text-xs font-mono text-[#1D493B] dark:text-[#72B596]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#72B596] animate-pulse" />
            <span className="font-semibold uppercase tracking-wider">
              Plataforma de Inteligência Operacional
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground font-sans leading-[1.08]">
            Encontre onde sua operação pode quebrar{" "}
            <span className="text-[#1D493B] dark:text-[#72B596]">
              antes que ela quebre.
            </span>
          </h1>

          {/* Subheadline & Philosophy */}
          <p className="mt-6 max-w-3xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            Sua empresa é uma rede de dependências. A Minerva conecta máquinas, processos, pessoas,
            manutenção e dados para revelar gargalos, riscos e pontos de ruptura antes que eles se transformem em prejuízo.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <button
              onClick={() => onOpenDiagnostic?.("hero")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#1D493B] dark:bg-[#72B596] hover:bg-[#15362C] dark:hover:bg-[#5da082] text-white dark:text-black text-sm font-semibold shadow-md transition-all hover:scale-[1.02] cursor-pointer"
            >
              <span>Mapear minha operação</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#operational-graph"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-sm font-medium transition-all"
            >
              <span>Ver como funciona</span>
              <Play className="w-3.5 h-3.5 text-[#1D493B] dark:text-[#72B596] fill-current" />
            </a>
          </div>

          {/* Reassurance Tags */}
          <div className="mt-10 pt-6 border-t border-border/60 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-mono text-muted-foreground">
            <span className="text-[11px] uppercase tracking-wider text-muted-foreground/80 mr-1">
              Foco em:
            </span>
            <span className="px-2.5 py-1 rounded-md bg-muted/60 border border-border/60 text-foreground">
              Pontos de Ruptura
            </span>
            <span className="px-2.5 py-1 rounded-md bg-muted/60 border border-border/60 text-foreground">
              Gargalos Ocultos
            </span>
            <span className="px-2.5 py-1 rounded-md bg-muted/60 border border-border/60 text-foreground">
              Ativos Críticos & Redundância
            </span>
            <span className="px-2.5 py-1 rounded-md bg-muted/60 border border-border/60 text-foreground">
              Prevenção de Paradas
            </span>
          </div>
        </div>

        {/* Operational Graph Interactive - First Scroll Visual Anchor */}
        <div className="mt-12 sm:mt-16">
          <OperationalGraph onOpenDiagnostic={() => onOpenDiagnostic?.("hero_graph")} />
        </div>
      </div>
    </section>
  );
}
