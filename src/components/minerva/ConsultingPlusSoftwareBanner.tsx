import {
  Users,
  Cpu,
  ArrowRight,
  CheckCircle2,
  FileText,
  Activity,
  Sparkles,
} from "lucide-react";

export function ConsultingPlusSoftwareBanner({ onOpenDiagnostic }: { onOpenDiagnostic?: () => void }) {
  return (
    <section className="py-16 sm:py-20 border-b border-border/70 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-2xl border border-[#1D493B]/30 dark:border-[#72B596]/30 bg-gradient-to-r from-[#1D493B]/10 via-background to-card shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/15 text-[#1D493B] dark:text-[#72B596] text-[11px] font-mono font-semibold uppercase tracking-wider">
                Modelo de Entrega Minerva
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-foreground font-sans tracking-tight">
                Implantação orientada por especialistas
                <br />
                <span className="text-[#1D493B] dark:text-[#72B596]">
                  + plataforma de monitoramento contínuo.
                </span>
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Não somos apenas um software que você contrata e tenta configurar sozinho.
                Nossos engenheiros entram na sua fábrica para mapear os processos e dependências.
                E diferente de consultorias tradicionais que entregam um relatório em PDF e vão embora,
                a Minerva deixa uma plataforma viva que continua aprendendo todos os dias.
              </p>

              <div className="pt-2 text-base font-semibold text-foreground font-sans italic">
                “Consultoria identifica o problema. A Minerva continua observando.”
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-xl border border-border/80 bg-card space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground block font-bold">
                A Diferença na Prática:
              </span>

              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-rose-500/5 border border-rose-500/20 text-muted-foreground">
                  <span className="text-rose-700 dark:text-rose-400 font-bold block mb-1">
                    CONSULTORIA TRADICIONAL
                  </span>
                  Entrevista a equipe, entrega um PowerPoint de 100 páginas e vai embora. Três meses depois, o relatório está desatualizado.
                </div>

                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-foreground">
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold block mb-1">
                    MINERVA OPERATIONAL INTELLIGENCE
                  </span>
                  Mapeamento inicial no chão de fábrica + ativação do Operational Graph contínuo, conectado às suas fontes de dados.
                </div>
              </div>

              <button
                onClick={onOpenDiagnostic}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1D493B] dark:bg-[#72B596] text-white dark:text-black text-xs font-semibold hover:bg-[#15362C] transition-colors cursor-pointer"
              >
                <span>Conversar com nossos especialistas operacionais</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
