import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

interface FinalCTASectionProps {
  onOpenDiagnostic?: (source?: string) => void;
}

export function FinalCTASection({ onOpenDiagnostic }: FinalCTASectionProps) {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden bg-gradient-to-b from-background via-card/50 to-background border-b border-border/70">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-25 dark:opacity-20">
        <div className="w-[600px] h-[350px] rounded-full bg-[#1D493B] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/15 border border-[#1D493B]/20 text-xs font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider font-semibold">
          Diagnóstico Operacional Inicial
        </div>

        <h2 className="mt-6 text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground font-sans leading-[1.12]">
          Qual é o ponto de ruptura que sua empresa{" "}
          <span className="text-[#1D493B] dark:text-[#72B596]">
            ainda não enxerga?
          </span>
        </h2>

        <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed">
          Mapeie sua operação e descubra onde risco, capacidade e conhecimento estão concentrados.
          Dê o primeiro passo para transformar dados desconexos em inteligência contínua.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onOpenDiagnostic?.("final_cta")}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#1D493B] dark:bg-[#72B596] hover:bg-[#15362C] dark:hover:bg-[#5da082] text-white dark:text-black text-sm sm:text-base font-semibold shadow-md transition-all hover:scale-[1.02] cursor-pointer"
          >
            <span>Mapear minha operação</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onOpenDiagnostic?.("final_cta_secondary")}
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-border bg-card/80 hover:bg-muted text-foreground text-sm font-medium transition-all cursor-pointer"
          >
            Falar com a Minerva
          </button>
        </div>

        {/* Reassurance Tags */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Diagnóstico inicial sem interrupção de fábrica
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Zero necessidade de migração prévia de dados
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Confidencialidade industrial garantida
          </span>
        </div>
      </div>
    </section>
  );
}
