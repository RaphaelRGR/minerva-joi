import { useState } from "react";
import {
  FileText,
  Search,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Hash,
  FileCheck2,
} from "lucide-react";

export function EvidenceFirstSection() {
  const [activeTab, setActiveTab] = useState<"doc1" | "doc2" | "doc3">("doc1");

  return (
    <section id="evidence-first" className="py-20 sm:py-28 border-b border-border/70 bg-card/40 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            Evidence-First Architecture
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            Não queremos apenas respostas.
            <br />
            <span className="text-muted-foreground font-normal">
              Queremos respostas 100% rastreáveis.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Em engenharia pesada e operações críticas, uma resposta sem proveniência não vale nada.
            Na Minerva, cada inferência se ancora em testes, normas ou dados físicos, com acesso
            imediato ao documento original.
          </p>
        </div>

        {/* The 5-Step Traceability Chain */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {/* Step 1 */}
          <div className="p-4 rounded-xl border border-border/80 bg-background/80 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                01 • Conclusão / Hipótese
              </span>
              <h4 className="mt-2 text-sm font-semibold text-foreground font-sans">
                Colapso de Filme Lubrificante
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Graxa LX-22 perde sustentação elasto-hidrodinâmica acima de 85°C.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-border/60 text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              HIP-01 (88% suporte)
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-4 rounded-xl border border-border/80 bg-background/80 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                02 • Raciocínio Físico
              </span>
              <h4 className="mt-2 text-sm font-semibold text-foreground font-sans">
                Gradiente de Viscosidade
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">
                VG 32 delamina sob taxa de cisalhamento γ &gt; 10⁶ s⁻¹ gerando atrito de aspereza.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-border/60 text-[11px] font-mono text-muted-foreground">
              Equações de Reynolds & Dowson
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-4 rounded-xl border border-border/80 bg-background/80 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                03 • Relações no Grafo
              </span>
              <h4 className="mt-2 text-sm font-semibold text-foreground font-sans">
                Entidades Conectadas
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">
                AX-400 → BR-72 → Graxa LX-22 → Teste T-388 → Falha FL-902.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-border/60 text-[11px] font-mono text-muted-foreground">
              5 nós correlacionados
            </div>
          </div>

          {/* Step 4 */}
          <div className="p-4 rounded-xl border border-border/80 bg-background/80 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                04 • Evidências Auditadas
              </span>
              <h4 className="mt-2 text-sm font-semibold text-foreground font-sans">
                Laudos Primários
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Relatório metalográfico TR-209, ensaio T-388 e NC-928.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-border/60 text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              3 registros validados
            </div>
          </div>

          {/* Step 5 */}
          <div className="p-4 rounded-xl border border-[#163F35] dark:border-emerald-400/60 bg-[#163F35]/5 flex flex-col justify-between shadow-xs">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#163F35] dark:text-emerald-400 font-bold">
                05 • Fonte Original Física
              </span>
              <h4 className="mt-2 text-sm font-semibold text-foreground font-sans">
                TR-209-Final-Signed.pdf
              </h4>
              <p className="mt-1 text-xs text-muted-foreground">
                Página 28, Seção 4.3, Parágrafo 3 marcado com hash SHA-256.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-border/60 text-[11px] font-mono text-[#163F35] dark:text-emerald-400 font-semibold">
              Visualização Auditável ›
            </div>
          </div>
        </div>

        {/* Interactive Original Document Inspector Box */}
        <div className="mt-10 rounded-2xl border border-border/80 bg-background shadow-lg overflow-hidden">
          {/* Document Viewer Header Bar */}
          <div className="p-4 bg-muted/70 border-b border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded bg-card border border-border/80 text-foreground">
                <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-foreground">
                    TR-209-Tribology-Report-Rev2.pdf
                  </span>
                  <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                    PDF Original Indexado
                  </span>
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">
                  Autoria: Laboratório de Metalurgia & Tribologia Asteron • Assinado por Dr. M. Arisawa
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
              <span>Página 28 de 42</span>
              <span className="hidden sm:inline">•</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                Trecho Auditado
              </span>
            </div>
          </div>

          {/* Document Page Simulation */}
          <div className="p-6 sm:p-10 font-mono text-xs sm:text-sm leading-relaxed text-foreground/85 bg-dot-grid">
            <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-xl border border-border/70 bg-card shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-border/60 text-[11px] text-muted-foreground">
                <span>ASTERON INDUSTRIES — RELATÓRIO DE ENSAIO DE BANCADA TR-209</span>
                <span>CONFIDENCIAL</span>
              </div>

              <div className="text-muted-foreground text-xs">
                4.2 Comportamento Dinâmico em Rotações Elevadas
                <br />
                Os testes com sensores ópticos de espessura de filme demonstraram comportamento estável até 12.000 RPM.
              </div>

              {/* The Highlighted Excerpt with Provenance Border */}
              <div className="p-4 rounded-lg bg-amber-500/10 dark:bg-amber-500/15 border-l-4 border-amber-500 text-foreground space-y-2">
                <div className="flex items-center justify-between text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                  <span>[4.3 Análise de Colapso Térmico da Graxa Sintética LX-22]</span>
                  <span className="text-[10px]">Pág. 28, Linhas 14-22</span>
                </div>
                <p className="italic text-xs sm:text-sm leading-relaxed">
                  “A partir de 40 minutos em regime sustentado a 18.000 RPM e carga axial residual de 1.8 kN,
                  a amostra registrou elevação térmica acelerada para 98.4°C. O laudo espectrométrico confirmou
                  a perda de sustentação elastoidrodinâmica (EHL) em decorrência da viscosidade insuficiente do óleo base (VG 32),
                  sendo recomendada a transição para rolamentos de gaiola em PEEK com folga C3 ou substituição do lubrificante.”
                </p>
                <div className="flex items-center gap-2 pt-1 text-[10px] text-emerald-700 dark:text-emerald-400 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Relação validada no Company Graph em 2024 • Vínculo com ECO-1142 confirmado</span>
                </div>
              </div>

              <div className="text-muted-foreground text-xs pt-1">
                4.4 Conclusão Preliminar e Encaminhamentos
                <br />
                Encaminhado para a gerência de engenharia de confiabilidade para deliberação sobre ECO emergencial.
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Hash de Auditoria: sha256:8f4c91...b3e2</span>
                <span>Assinatura Digital Válida</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
