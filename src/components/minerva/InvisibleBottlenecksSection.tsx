import { useState } from "react";
import {
  TrendingDown,
  Clock,
  Search,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Layers,
  HelpCircle,
} from "lucide-react";

export function InvisibleBottlenecksSection() {
  const [revealed, setRevealed] = useState(true);

  return (
    <section id="gargalos-invisiveis" className="py-20 sm:py-28 border-b border-border/70 bg-card/40 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Storytelling Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/10 border border-[#1D493B]/20 text-[11px] font-mono text-[#1D493B] dark:text-[#72B596] uppercase tracking-wider">
            Storytelling Industrial
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans leading-[1.12]">
            Onde a capacidade de entrega desapareceu?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Um caso clássico observado em indústrias de média e alta complexidade: o maquinário
            continua o mesmo, mas o prazo de entrega quintuplicou.
          </p>
        </div>

        {/* Story Comparison Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: The Mystery */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-border/80 bg-background/90 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                O Sintoma Aparente
              </span>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-muted/40 border border-border/70 text-xs sm:text-sm font-mono space-y-1">
                  <span className="text-muted-foreground block text-[10px]">CENÁRIO HÁ 4 ANOS:</span>
                  <strong className="text-foreground text-sm font-semibold">
                    Entregas realizadas em 90 dias com 94% de cumprimento (OTD).
                  </strong>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs sm:text-sm font-mono space-y-1 text-rose-700 dark:text-rose-400">
                  <span className="block text-[10px] uppercase font-bold">CENÁRIO ATUAL:</span>
                  <strong className="text-foreground text-sm font-semibold">
                    Backlog superior a 1 ano. Clientes cobrando e custos disparando.
                  </strong>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                A intuição da diretoria costuma sugerir: <em>“Precisamos comprar mais máquinas.”</em>
                <br />
                Mas os tornos e fresadoras continuam operando na mesma velocidade.
              </p>
            </div>

            <div className="pt-4 border-t border-border/70 flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <HelpCircle className="w-4 h-4 text-[#D5A54A]" />
              <span>Diagnóstico tradicional não encontra a causa porque analisa cada máquina isolada.</span>
            </div>
          </div>

          {/* Right: What Minerva Discovered */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-[#1D493B]/40 dark:border-[#72B596]/40 bg-[#1D493B]/5 dark:bg-[#72B596]/5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#1D493B] dark:text-[#72B596] font-bold">
                  O que a Minerva Revelou no Operational Graph:
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#1D493B]/10 dark:bg-[#72B596]/20 text-[#1D493B] dark:text-[#72B596] font-semibold">
                  Dependências Ocultas Mapeadas
                </span>
              </div>

              {/* 4 Hidden Chain Bottlenecks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1 text-xs font-mono">
                  <span className="text-[#D5A54A] font-bold">01 • Fila de Engenharia</span>
                  <p className="text-foreground text-[11px]">
                    11 dias úteis perdidos em aprovação de desenho porque 1 especialista centralizava todas as assinaturas.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1 text-xs font-mono">
                  <span className="text-[#D5A54A] font-bold">02 • Setup do Torno</span>
                  <p className="text-foreground text-[11px]">
                    18% do tempo útil das máquinas desperdiçado em trocas de ferramenta desnecessárias por falta de sequenciamento.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1 text-xs font-mono">
                  <span className="text-[#D36B63] font-bold">03 • Gargalo Metrológico (CMM)</span>
                  <p className="text-foreground text-[11px]">
                    Peças usinadas passavam até 14 dias esperando vaga na única CMM da fábrica antes de ir para montagem.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-card border border-border/80 space-y-1 text-xs font-mono">
                  <span className="text-[#D5A54A] font-bold">04 • Lead Time de Fornecedor</span>
                  <p className="text-foreground text-[11px]">
                    Fornecedor exclusivo de forjados adicionou +22 dias de atraso sem que o sistema de compras alertasse a produção.
                  </p>
                </div>
              </div>

              {/* The Grand Conclusion */}
              <div className="mt-4 p-4 rounded-xl bg-card border border-[#1D493B]/30 dark:border-[#72B596]/30 shadow-xs">
                <p className="text-sm sm:text-base font-semibold text-foreground font-sans leading-snug">
                  “O problema não era falta de capacidade instalada de máquinas.
                  <br />
                  <span className="text-[#1D493B] dark:text-[#72B596]">
                    Era uma combinação de dependências invisíveis travando a cadeia.”
                  </span>
                </p>
              </div>
            </div>

            <div className="pt-2 text-xs font-mono text-muted-foreground flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Sem comprar uma única máquina nova, a capacidade útil aumentou 31% com o destravamento desses 4 pontos.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
