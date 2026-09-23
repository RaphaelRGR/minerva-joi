import { useState, useMemo } from "react";
import {
  Network,
  Activity,
  AlertTriangle,
  Play,
  RotateCcw,
  Zap,
  CheckCircle2,
  AlertOctagon,
  Wrench,
  Package,
  Layers,
  Users,
  Building2,
  Clock,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";

export interface OpNode {
  id: string;
  name: string;
  code: string;
  category:
    | "maquina"
    | "processo"
    | "pessoa"
    | "fornecedor"
    | "pedido"
    | "inspecao"
    | "risco";
  status: "saudavel" | "atencao" | "ruptura";
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  description: string;
  impactIfFails: string;
  connectedIds: string[];
  metrics: { label: string; value: string }[];
  recommendation: string;
}

const OP_NODES: OpNode[] = [
  {
    id: "center_corp",
    name: "Asteron Planta 01 (Operação Industrial)",
    code: "PLANTA-01",
    category: "processo",
    status: "saudavel",
    x: 50,
    y: 50,
    description: "Núcleo de orquestração de produção contínua, usinagem pesada e montagem final.",
    impactIfFails: "Parada de expedição geral.",
    connectedIds: ["pedidos", "eng", "cnc04", "forn_omega", "comp_central"],
    metrics: [
      { label: "Capacidade Ativa", value: "72% nominal" },
      { label: "Lead Time Médio", value: "114 dias" },
      { label: "Pontos de Ruptura Mapeados", value: "5 ativos críticos" },
    ],
    recommendation: "Monitorar dependências de gargalo na usinagem e inspeção.",
  },
  {
    id: "pedidos",
    name: "Carteira de Pedidos / Backlog",
    code: "PED-8412",
    category: "pedido",
    status: "atencao",
    x: 18,
    y: 24,
    description: "Lotes contratuais de turbomáquinas com prazo de entrega comprometido por atrasos em cascata.",
    impactIfFails: "Multas contratuais e perda de clientes estratégicos.",
    connectedIds: ["eng", "cnc04"],
    metrics: [
      { label: "Backlog Acumulado", value: "14 meses" },
      { label: "Valor em Risco", value: "R$ 8.4M" },
      { label: "Pedidos Afetados", value: "18 contratos" },
    ],
    recommendation: "Desafogar fila de aprovação de engenharia e inspeção CMM.",
  },
  {
    id: "eng",
    name: "Engenharia de Produto & Liberação",
    code: "ENG-LIB",
    category: "processo",
    status: "atencao",
    x: 32,
    y: 18,
    description: "Equipe técnica responsável pela liberação de desenhos e parametrização de ECOs.",
    impactIfFails: "Fila de espera de 11 dias úteis antes de iniciar produção.",
    connectedIds: ["pedidos", "esp_mats", "cnc04"],
    metrics: [
      { label: "Fila Média", value: "11 dias p/ aprovação" },
      { label: "Gargalo Humano", value: "1 especialista centraliza" },
    ],
    recommendation: "Padronizar aprovações menores para eliminar retenção desnecessária.",
  },
  {
    id: "esp_mats",
    name: "Especialista em Ligas & Materiais",
    code: "PES-MARCOS",
    category: "pessoa",
    status: "atencao",
    x: 48,
    y: 16,
    description: "Único engenheiro sênior que assina tolerâncias de aços especiais e tratamentos térmicos.",
    impactIfFails: "Toda a linha paralisa se o especialista estiver ausente.",
    connectedIds: ["eng", "forn_omega"],
    metrics: [
      { label: "Centralidade de Decisão", value: "88% dos pareceres" },
      { label: "Risco de Sucessão", value: "Altíssimo" },
    ],
    recommendation: "Documentar critérios de liberação no Operational Graph.",
  },
  {
    id: "forn_omega",
    name: "Fornecedor Forjados Omega",
    code: "FORN-OMEGA",
    category: "fornecedor",
    status: "atencao",
    x: 80,
    y: 20,
    description: "Fornecedor exclusivo de blanks forjados em liga especial de níquel.",
    impactIfFails: "Parada completa da usinagem por falta de matéria-prima.",
    connectedIds: ["center_corp", "cnc04", "esp_mats"],
    metrics: [
      { label: "Lead Time de Envio", value: "73 dias (+22 dias de atraso)" },
      { label: "Fornecedor Alternativo", value: "Nenhum qualificado" },
    ],
    recommendation: "Qualificar segundo fornecedor e revisar estoque de segurança.",
  },
  {
    id: "cnc04",
    name: "Torno CNC 04 (Ativo Crítico)",
    code: "CNC-04",
    category: "maquina",
    status: "ruptura",
    x: 30,
    y: 54,
    description: "Torno vertical pesado sem redundância na planta. Usina carcaças de 4 famílias de produto.",
    impactIfFails: "Se este ativo parar, 28% da capacidade da fábrica fica indisponível imediatamente.",
    connectedIds: ["center_corp", "op_joao", "cmm02", "montagem", "comp_central"],
    metrics: [
      { label: "Criticidade Operacional", value: "PONTO DE RUPTURA" },
      { label: "Redundância", value: "NENHUMA (Ativo Único)" },
      { label: "Produtos Dependentes", value: "4 famílias (28% faturamento)" },
      { label: "Observabilidade Atual", value: "Zero sensores (sem vibração)" },
      { label: "Peça Crítica (Mancal)", value: "Lead time de reposição: 70 dias" },
    ],
    recommendation: "Instrumentar sensor de vibração e temperatura imediatamente; manter mancal de reserva.",
  },
  {
    id: "op_joao",
    name: "Operador Especialista João",
    code: "OP-JOAO",
    category: "pessoa",
    status: "atencao",
    x: 15,
    y: 68,
    description: "Único operador de turno capaz de realizar o setup de fixação complexo do CNC 04.",
    impactIfFails: "Setup atrasa de 4h para até 16h em caso de falta.",
    connectedIds: ["cnc04"],
    metrics: [
      { label: "Dependência de Setup", value: "100% dos setups pesados" },
      { label: "Procedimento Escrito", value: "Incompleto" },
    ],
    recommendation: "Criar POP digital de fixação e treinar operador secundário.",
  },
  {
    id: "cmm02",
    name: "Máquina de Medir por Coordenadas (CMM 02)",
    code: "CMM-02",
    category: "inspecao",
    status: "atencao",
    x: 65,
    y: 62,
    description: "Equipamento metrológico que inspeciona 100% das peças usinadas antes da montagem.",
    impactIfFails: "Fila acumulada de peças prontas esperando liberação para montagem.",
    connectedIds: ["cnc04", "montagem"],
    metrics: [
      { label: "Fila de Inspeção", value: "Crescimento de +34% em 60 dias" },
      { label: "Tempo Médio / Peça", value: "48 minutos" },
    ],
    recommendation: "Adotar inspeção por amostragem estatística e calibrar CMM secundária.",
  },
  {
    id: "montagem",
    name: "Célula de Montagem Final & Teste",
    code: "CEL-MONT",
    category: "processo",
    status: "saudavel",
    x: 82,
    y: 68,
    description: "Linha final onde componentes usinados e comprados são integrados.",
    impactIfFails: "Parada de expedição.",
    connectedIds: ["cmm02", "expedicao"],
    metrics: [
      { label: "Ocupação Atual", value: "54% (Ociosa aguardando peças)" },
      { label: "Gargalo a Montante", value: "CMM 02 e CNC 04" },
    ],
    recommendation: "Sincronizar fluxo puxado com base no throughput real da usinagem.",
  },
  {
    id: "expedicao",
    name: "Expedição & Entrega ao Cliente",
    code: "EXP-LOG",
    category: "processo",
    status: "atencao",
    x: 88,
    y: 84,
    description: "Embalagem, documentação fiscal e transporte de turbomáquinas prontas.",
    impactIfFails: "Atraso no faturamento do mês.",
    connectedIds: ["montagem"],
    metrics: [
      { label: "On-Time Delivery (OTD)", value: "61% (Meta: 92%)" },
      { label: "Causa Raiz", value: "Atrasos acumulados a montante" },
    ],
    recommendation: "Visualizar gargalos antes que o pedido chegue atrasado ao fim do mês.",
  },
  {
    id: "comp_central",
    name: "Compressor Central de Ar Comprimido",
    code: "COMP-CENTRAL",
    category: "maquina",
    status: "ruptura",
    x: 42,
    y: 84,
    description: "Alimenta ar de comando pneumático para todos os centros de usinagem e fixadores.",
    impactIfFails: "Se desarmar, derruba a pressão de ar de toda a fábrica em 90 segundos.",
    connectedIds: ["center_corp", "cnc04"],
    metrics: [
      { label: "Impacto em Caso de Falha", value: "100% da fábrica para" },
      { label: "Instrumentação Atual", value: "Manômetro analógico local" },
      { label: "Idade do Equipamento", value: "18 anos em operação contínua" },
    ],
    recommendation: "Instalar sensor de pressão na linha principal e válvula de alívio automatizada.",
  },
];

export function OperationalGraph({ onOpenDiagnostic }: { onOpenDiagnostic?: () => void }) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("cnc04");
  const [simulateFailure, setSimulateFailure] = useState<boolean>(false);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const selectedNode = useMemo(
    () => OP_NODES.find((n) => n.id === selectedNodeId) || OP_NODES[5],
    [selectedNodeId]
  );

  // Nodes affected when Torno CNC 04 fails
  const failureAffectedIds = useMemo(
    () => new Set(["cnc04", "op_joao", "cmm02", "montagem", "expedicao", "pedidos"]),
    []
  );

  // Status styling
  const getNodeVisuals = (node: OpNode) => {
    const isSimulatingFailure = simulateFailure && failureAffectedIds.has(node.id);
    const effectiveStatus = isSimulatingFailure
      ? node.id === "cnc04"
        ? "ruptura"
        : "atencao"
      : node.status;

    if (effectiveStatus === "ruptura") {
      return {
        dot: "#D36B63",
        border: "border-[#D36B63]",
        bg: "bg-[#D36B63]/15",
        text: "text-[#D36B63]",
        badge: "PONTO DE RUPTURA",
        pulse: true,
      };
    }
    if (effectiveStatus === "atencao") {
      return {
        dot: "#D5A54A",
        border: "border-[#D5A54A]",
        bg: "bg-[#D5A54A]/15",
        text: "text-[#D5A54A]",
        badge: "VULNERABILIDADE",
        pulse: false,
      };
    }
    return {
      dot: "#72B596",
      border: "border-[#72B596]",
      bg: "bg-[#72B596]/15",
      text: "text-[#72B596]",
      badge: "ESTÁVEL",
      pulse: false,
    };
  };

  // Edges list
  const edges = useMemo(() => {
    const list: { from: OpNode; to: OpNode; isAffected: boolean; key: string }[] = [];
    const seen = new Set<string>();

    OP_NODES.forEach((from) => {
      from.connectedIds.forEach((toId) => {
        const to = OP_NODES.find((n) => n.id === toId);
        if (!to) return;
        const key = [from.id, to.id].sort().join("--");
        if (seen.has(key)) return;
        seen.add(key);

        const isAffected =
          simulateFailure &&
          failureAffectedIds.has(from.id) &&
          failureAffectedIds.has(to.id);

        list.push({ from, to, isAffected, key });
      });
    });
    return list;
  }, [simulateFailure, failureAffectedIds]);

  return (
    <div
      id="operational-graph"
      className="relative rounded-2xl border border-border/80 bg-card/80 backdrop-blur-md shadow-xl overflow-hidden transition-all duration-300"
    >
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-5 py-4 border-b border-border/70 bg-muted/40">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-[#1D493B]/10 dark:bg-[#72B596]/15 text-[#1D493B] dark:text-[#72B596] border border-[#1D493B]/20">
            <Network className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold tracking-tight text-foreground font-sans">
                Operational Graph • Asteron Industries
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Rede de Dependências Viva
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Conectando máquinas, processos, pessoas, compras, manutenção e pedidos.
            </p>
          </div>
        </div>

        {/* Micro-Interaction: Simular Falha no Torno CNC 04 */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSimulateFailure(!simulateFailure)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              simulateFailure
                ? "bg-[#D36B63] text-white shadow-md animate-pulse"
                : "bg-card border border-border/80 text-foreground hover:bg-muted"
            }`}
          >
            {simulateFailure ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Resetar Simulação</span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 text-[#D36B63]" />
                <span>Simular Falha no Torno CNC 04</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Grid: Graph Viewport + Detail Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px] lg:min-h-[560px]">
        {/* Left: Interactive Graph Canvas */}
        <div className="relative lg:col-span-8 p-3 sm:p-5 flex flex-col justify-between overflow-hidden bg-dot-grid">
          {/* Status Indicators Legend */}
          <div className="flex flex-wrap items-center gap-3 mb-2 text-[11px] font-mono text-muted-foreground select-none">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#72B596]" /> Operação Estável
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D5A54A]" /> Vulnerabilidade / Gargalo
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D36B63] animate-pulse" /> Ponto de Ruptura Crítico
            </span>
            <span className="ml-auto text-[10px] hidden md:inline text-muted-foreground/80">
              Clique em qualquer nó para inspecionar dependências
            </span>
          </div>

          {/* SVG Viewport */}
          <div className="relative w-full h-[390px] sm:h-[450px] rounded-xl border border-border/60 bg-background/60 shadow-inner overflow-hidden">
            {/* SVG Connecting Edges */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="failureEdge" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#D36B63" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#D5A54A" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              {edges.map(({ from, to, isAffected, key }) => {
                const strokeColor = isAffected
                  ? "url(#failureEdge)"
                  : "var(--border)";
                const strokeWidth = isAffected ? 0.7 : 0.3;
                const strokeOpacity = isAffected ? 1 : 0.4;

                return (
                  <line
                    key={key}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeOpacity={strokeOpacity}
                    strokeDasharray={isAffected ? "1 0.8" : undefined}
                    className={isAffected ? "animate-pulse" : ""}
                  />
                );
              })}
            </svg>

            {/* Nodes Rendered over SVG */}
            {OP_NODES.map((node) => {
              const isSelected = selectedNodeId === node.id;
              const isHovered = hoveredNodeId === node.id;
              const visual = getNodeVisuals(node);
              const isCenter = node.id === "center_corp";

              return (
                <div
                  key={node.id}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  onClick={() => setSelectedNodeId(node.id)}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  className={`absolute z-10 cursor-pointer select-none transition-all duration-300 ${
                    isSelected ? "scale-110 z-30" : "hover:scale-105"
                  }`}
                >
                  {isCenter ? (
                    <div
                      className={`px-3 py-1.5 rounded-full border shadow-md font-mono text-xs flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-[#1D493B] text-white border-emerald-400 ring-2 ring-emerald-500/30"
                          : "bg-card border-border text-foreground hover:border-[#1D493B]"
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5 text-[#72B596]" />
                      <span className="font-semibold uppercase tracking-wider">{node.code}</span>
                    </div>
                  ) : (
                    <div
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-mono shadow-xs backdrop-blur-xs transition-all ${
                        isSelected
                          ? "bg-[#1D493B] text-white border-emerald-400 ring-2 ring-emerald-500/40"
                          : `${visual.bg} ${visual.border} text-foreground hover:border-foreground/60`
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          visual.pulse ? "animate-pulse" : ""
                        }`}
                        style={{ backgroundColor: visual.dot }}
                      />
                      <span className="font-semibold truncate max-w-[110px] sm:max-w-[130px]">
                        {node.code}
                      </span>
                    </div>
                  )}

                  {/* Micro Tooltip */}
                  {(isHovered || isSelected) && !isCenter && (
                    <div className="absolute left-1/2 -top-7 -translate-x-1/2 px-2 py-0.5 rounded bg-foreground text-background text-[10px] font-mono whitespace-nowrap z-40 pointer-events-none shadow-md">
                      {node.name}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom simulation explanation banner */}
          <div className="mt-3 p-2.5 rounded-lg bg-muted/40 border border-border/70 text-xs font-mono flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#D36B63] shrink-0" />
              <span className="text-foreground">
                {simulateFailure
                  ? "Propagação ativa: A falha no Torno CNC 04 afeta 4 famílias de produto e gera fila imediata de montagem."
                  : "Dica: Clique em 'Simular Falha no Torno CNC 04' para visualizar a quebra em cascata pela operação."}
              </span>
            </div>
            <span className="text-[10px] text-muted-foreground hidden sm:inline">
              Tempo de detecção: 0.2s
            </span>
          </div>
        </div>

        {/* Right: Detailed Node Inspector */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-border/80 p-5 bg-card/60 flex flex-col justify-between">
          <div>
            {/* Category and Status Badge */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Entidade: {selectedNode.category.toUpperCase()}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${
                  selectedNode.status === "ruptura"
                    ? "bg-[#D36B63]/15 text-[#D36B63] border-[#D36B63]/40"
                    : selectedNode.status === "atencao"
                      ? "bg-[#D5A54A]/15 text-[#D5A54A] border-[#D5A54A]/40"
                      : "bg-[#72B596]/15 text-[#72B596] border-[#72B596]/40"
                }`}
              >
                {selectedNode.status === "ruptura"
                  ? "Ponto de Ruptura"
                  : selectedNode.status === "atencao"
                    ? "Vulnerabilidade"
                    : "Operação Estável"}
              </span>
            </div>

            <h4 className="text-base font-semibold text-foreground tracking-tight">
              {selectedNode.name}
            </h4>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              {selectedNode.description}
            </p>

            {/* Impact If Fails Warning Box */}
            <div className="mt-3.5 p-3 rounded-lg border border-rose-500/30 bg-rose-500/5 text-xs font-mono space-y-1">
              <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400 font-bold uppercase text-[10px]">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Impacto em Caso de Falha</span>
              </div>
              <p className="text-foreground leading-relaxed">{selectedNode.impactIfFails}</p>
            </div>

            {/* Technical & Operational Metrics */}
            <div className="mt-4 pt-3 border-t border-border/70 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                Dados Operacionais do Grafo
              </span>
              <div className="space-y-1.5">
                {selectedNode.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between p-1.5 rounded bg-muted/30 text-[11px] font-mono"
                  >
                    <span className="text-muted-foreground">{m.label}:</span>
                    <span className="font-semibold text-foreground truncate max-w-[160px]">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actionable Recommendation */}
            <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono space-y-1">
              <span className="text-emerald-700 dark:text-emerald-400 font-bold block uppercase text-[10px]">
                Recomendação da Minerva
              </span>
              <p className="text-foreground">{selectedNode.recommendation}</p>
            </div>
          </div>

          {/* Bottom CTA to trigger qualification */}
          <div className="mt-5 pt-3 border-t border-border/70">
            <button
              onClick={onOpenDiagnostic}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#1D493B] dark:bg-[#72B596] hover:bg-[#15362C] dark:hover:bg-[#5da082] text-white dark:text-black text-xs font-medium transition-colors cursor-pointer"
            >
              <span>Mapear pontos de ruptura da minha operação</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
