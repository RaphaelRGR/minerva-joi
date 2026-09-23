import { Logo } from "./Logo";
import { ShieldCheck } from "lucide-react";

export function Footer({ onOpenDiagnostic }: { onOpenDiagnostic?: () => void }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <Logo size={32} />
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm">
              Plataforma de inteligência operacional para a indústria.
              Mapeamos dependências, processos, pessoas e dados para revelar
              pontos de ruptura antes que se transformem em paradas de linha ou atrasos.
            </p>
            <div className="pt-2 text-xs font-mono text-muted-foreground">
              “Sua empresa é uma rede de dependências. A Minerva mostra onde ela é frágil.”
            </div>
          </div>

          {/* Nav Col 1 */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
              Capacidades
            </span>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <a href="#operational-graph" className="hover:text-foreground transition-colors">
                  Operational Graph
                </a>
              </li>
              <li>
                <a href="#pontos-de-ruptura" className="hover:text-foreground transition-colors">
                  Mapa de Ruptura
                </a>
              </li>
              <li>
                <a href="#gargalos-invisiveis" className="hover:text-foreground transition-colors">
                  Gargalos Invisíveis
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenDiagnostic}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Solicitar Diagnóstico
                </button>
              </li>
            </ul>
          </div>

          {/* Nav Col 2 */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
              Metodologia
            </span>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <a href="#como-funciona" className="hover:text-foreground transition-colors">
                  Os 5 Verbos
                </a>
              </li>
              <li>
                <a href="#fontes" className="hover:text-foreground transition-colors">
                  Conectores de Dados
                </a>
              </li>
              <li>
                <a href="#como-funciona" className="hover:text-foreground transition-colors">
                  Máquinas Legadas
                </a>
              </li>
              <li>
                <a href="#fontes" className="hover:text-foreground transition-colors">
                  Zero Caixa-Preta
                </a>
              </li>
            </ul>
          </div>

          {/* Nav Col 3: Enterprise Trust */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
              Confidencialidade
            </span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              O conhecimento da sua operação pertence exclusivamente à sua empresa.
              Isolamento estrito por organização e garantia absoluta de não utilização de dados industriais em modelos públicos.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Arquitetura Segura B2B Industrial</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <p>© {currentYear} Minerva Operational Intelligence. Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <span>Privacidade de Dados</span>
            <span>Segurança Industrial</span>
            <span>Termos de Uso</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
