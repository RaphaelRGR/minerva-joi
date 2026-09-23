import { useState, useMemo } from "react";
import {
  Network,
  Activity,
  FileText,
  AlertTriangle,
  GitBranch,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Filter,
  Sparkles,
  Layers,
  Database,
  Building2,
} from "lucide-react";

export interface GraphNode {
  id: string;
  name: string;
  code: string;
  category:
    | "produto"
    | "componente"
    | "material"
    | "teste"
    | "requisito"
    | "falha"
    | "investigacao"
    | "hipotese"
    | "alteracao"
    | "fornecedor"
    | "documento"
    | "pessoa";
  status?: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  description: string;
  metadata: { label: string; value: string }[];
  connectedIds: string[];
  evidenceDoc?: string;
}

const CATEGORY_STYLES: Record<
  GraphNode["category"],
  { label: string; color: string; border: string; bg: string; dot: string }
> = {
  produto: {
    label: "Produto",
    color: "text-emerald-700 dark:text-emerald-300",
    border: "border-emerald-500/40",
    bg: "bg-emerald-500/10",
    dot: "#10B981",
  },
  componente: {
    label: "Componente",
    color: "text-teal-700 dark:text-teal-300",
    border: "border-teal-500/40",
    bg: "bg-teal-500/10",
    dot: "#14B8A6",
  },
  material: {
    label: "Material/Lubrificante",
    color: "text-cyan-700 dark:text-cyan-300",
    border: "border-cyan-500/40",
    bg: "bg-cyan-500/10",
    dot: "#06B6D4",
  },
  teste: {
    label: "Teste Técnico",
    color: "text-blue-700 dark:text-blue-300",
    border: "border-blue-500/40",
    bg: "bg-blue-500/10",
    dot: "#3B82F6",
  },
  requisito: {
    label: "Requisito de Engenharia",
    color: "text-indigo-700 dark:text-indigo-300",
    border: "border-indigo-500/40",
    bg: "bg-indigo-500/10",
    dot: "#6366F1",
  },
  falha: {
    label: "Sintoma / Falha",
    color: "text-rose-700 dark:text-rose-300",
    border: "border-rose-500/50",
    bg: "bg-rose-500/15",
    dot: "#EF4444",
  },
  investigacao: {
    label: "Investigação",
    color: "text-amber-700 dark:text-amber-300",
    border: "border-amber-500/50",
    bg: "bg-amber-500/15",
    dot: "#F59E0B",
  },
  hipotese: {
    label: "Hipótese de Causa",
    color: "text-amber-800 dark:text-amber-200",
    border: "border-amber-600/40",
    bg: "bg-amber-500/10",
    dot: "#D97706",
  },
  alteracao: {
    label: "Alteração de Engenharia (ECO)",
    color: "text-purple-700 dark:text-purple-300",
    border: "border-purple-500/40",
    bg: "bg-purple-500/10",
    dot: "#A855F7",
  },
  fornecedor: {
    label: "Fornecedor Homologado",
    color: "text-slate-700 dark:text-slate-300",
    border: "border-slate-500/40",
    bg: "bg-slate-500/10",
    dot: "#64748B",
  },
  documento: {
    label: "Documento / FMEA",
    color: "text-emerald-800 dark:text-emerald-200",
    border: "border-emerald-600/40",
    bg: "bg-emerald-600/10",
    dot: "#059669",
  },
  pessoa: {
    label: "Especialista Técnico",
    color: "text-stone-700 dark:text-stone-300",
    border: "border-stone-500/40",
    bg: "bg-stone-500/10",
    dot: "#78716C",
  },
};

const ASTERON_NODES: GraphNode[] = [
  {
    id: "center",
    name: "Asteron Industries",
    code: "CORP-AST",
    category: "produto",
    status: "Company Graph Ativo",
    x: 50,
    y: 50,
    description: "Núcleo de memória técnica e operacional conectando plantas e unidades de P&D.",
    metadata: [
      { label: "Unidades Conectadas", value: "3 Plantas Industriais" },
      { label: "Nós Técnicos Indexados", value: "48.290 entidades" },
      { label: "Relações Ativas", value: "192.410 conexões causais" },
    ],
    connectedIds: ["ax400", "br72", "pop14", "arisawa", "timken"],
  },
  {
    id: "ax400",
    name: "Turbo-Expansor AX-400",
    code: "AX-400",
    category: "produto",
    status: "Em Produção / Monitorado",
    x: 32,
    y: 42,
    description: "Equipamento rotativo de alta pressão para compressão de gás criogênico.",
    metadata: [
      { label: "Revisão", value: "Rev. 4.2" },
      { label: "Potência Nominal", value: "450 kW @ 18.000 RPM" },
      { label: "Sistemas Críticos", value: "Mancal, Selagem, Rotor" },
    ],
    connectedIds: ["center", "br72", "req0082", "falha_temp", "inv0321"],
  },
  {
    id: "br72",
    name: "Rolamento de Esferas BR-72",
    code: "BR-72",
    category: "componente",
    status: "Alvo de Investigação",
    x: 24,
    y: 28,
    description: "Rolamento cerâmico híbrido montado no lado acoplado do eixo primário.",
    metadata: [
      { label: "Tolerância Alojamento", value: "ISO H7 (+0.025 / 0)" },
      { label: "Vida L10h Requerida", value: "> 20.000 horas" },
      { label: "Fornecedor Primário", value: "Timken / SKF Ind." },
    ],
    connectedIds: ["ax400", "lx22", "t388", "falha_temp", "eco1142", "timken"],
    evidenceDoc: "FMEA-AX400-Sec4.2.pdf",
  },
  {
    id: "lx22",
    name: "Graxa Sintética LX-22",
    code: "LX-22",
    category: "material",
    status: "Especificação Vigente",
    x: 14,
    y: 45,
    description: "Lubrificante de éster sintético com viscosidade base ISO VG 32 para temperaturas extremas.",
    metadata: [
      { label: "Viscosidade Cinemática", value: "32 cSt @ 40°C" },
      { label: "Ponto de Gota", value: "260°C" },
      { label: "Último Lote de Teste", value: "LT-2026-08" },
    ],
    connectedIds: ["br72", "t388", "hip_lub"],
    evidenceDoc: "FT-LX22-Mobil-Spec.pdf",
  },
  {
    id: "falha_temp",
    name: "Superaquecimento do Mancal (>95°C)",
    code: "FL-902",
    category: "falha",
    status: "Anomalia Crítica",
    x: 35,
    y: 72,
    description: "Elevação brusca de temperatura registrada nos sensores PT100 após 40 minutos em carga plena.",
    metadata: [
      { label: "Limite Térmico Normal", value: "68°C ± 4°C" },
      { label: "Pico Registrado", value: "98.4°C @ 42 min" },
      { label: "Ocorrências Históricas", value: "3 casos similares em 2023" },
    ],
    connectedIds: ["ax400", "br72", "inv0321", "hip_lub", "hip_carga"],
    evidenceDoc: "Telemetry-Log-Run412.csv",
  },
  {
    id: "inv0321",
    name: "Investigação INV-0321",
    code: "INV-0321",
    category: "investigacao",
    status: "Em Análise Estruturada",
    x: 52,
    y: 78,
    description: "Investigação de causa e impacto do aquecimento anormal do eixo no banco de testes.",
    metadata: [
      { label: "Início", value: "Ontem, 14:15" },
      { label: "Líder Técnico", value: "Dr. M. Arisawa" },
      { label: "Hipóteses Ativas", value: "3 analisadas (1 forte)" },
    ],
    connectedIds: ["falha_temp", "hip_lub", "hip_carga", "eco1142", "arisawa"],
    evidenceDoc: "INV-0321-Working-Report.pdf",
  },
  {
    id: "hip_lub",
    name: "Hipótese: Viscosidade Insuficiente em Regime",
    code: "HIP-01",
    category: "hipotese",
    status: "Evidência Forte (88%)",
    x: 22,
    y: 62,
    description: "Óleo base VG 32 perde sustentação de filme elasto-hidrodinâmico sob cisalhamento a 18.000 RPM.",
    metadata: [
      { label: "Grau de Confiança", value: "88% suportado por testes" },
      { label: "Evidência Principal", value: "Relatório de Teste Térmico TR-209" },
      { label: "Validador", value: "Engenharia de Tribologia" },
    ],
    connectedIds: ["falha_temp", "lx22", "inv0321", "t388", "tr209"],
    evidenceDoc: "TR-209-Tribology-Analysis.pdf",
  },
  {
    id: "hip_carga",
    name: "Hipótese: Sobrecarga Dinâmica Radial",
    code: "HIP-02",
    category: "hipotese",
    status: "Evidência Moderada (64%)",
    x: 48,
    y: 92,
    description: "Desvio momentâneo de balanceamento do rotor gerando esforço radial acima de 12 kN.",
    metadata: [
      { label: "Grau de Confiança", value: "64%" },
      { label: "Evidência", value: "Espectro FFT T-402 (Pico 1X regular)" },
      { label: "Status", value: "Pendente de inspeção física" },
    ],
    connectedIds: ["falha_temp", "inv0321"],
  },
  {
    id: "t388",
    name: "Teste Térmico de Bancada T-388",
    code: "T-388",
    category: "teste",
    status: "Concluído com Dados",
    x: 18,
    y: 15,
    description: "Protocolo de ensaio de resistência térmica contínua de 120 horas a rotação máxima.",
    metadata: [
      { label: "Protocolo", value: "ASTM D-3336 Modificado" },
      { label: "Data de Execução", value: "Outubro/2024" },
      { label: "Conclusão", value: "Delaminação de filme lubrificante acima de 80°C" },
    ],
    connectedIds: ["br72", "lx22", "hip_lub", "tr209", "req0082"],
    evidenceDoc: "TR-388-Bancada-Termica.pdf",
  },
  {
    id: "tr209",
    name: "Laudo Tribológico TR-209",
    code: "DOC-TR209",
    category: "documento",
    status: "Evidência Rastreada (Pág. 28)",
    x: 10,
    y: 75,
    description: "Análise metalográfica e de viscosidade sob temperatura demonstrando colapso da graxa LX-22.",
    metadata: [
      { label: "Páginas Indexadas", value: "42 páginas (OCR semântico)" },
      { label: "Trecho Rastreável", value: "Seção 4.3, Pág. 28, Parágrafo 3" },
      { label: "Laboratório", value: "Materiais & Metalurgia Asteron" },
    ],
    connectedIds: ["hip_lub", "t388"],
    evidenceDoc: "TR-209-Final-Signed.pdf",
  },
  {
    id: "req0082",
    name: "Requisito REQ-0082: Temperatura Máxima",
    code: "REQ-0082",
    category: "requisito",
    status: "Comprometido no Teste",
    x: 44,
    y: 18,
    description: "Especificação de projeto estipula temperatura contínua de mancal inferior a 82°C em operação severa.",
    metadata: [
      { label: "Norma Aplicável", value: "API 617 / ISO 10439" },
      { label: "Margem de Segurança", value: "+15°C antes do trip" },
      { label: "Classificação", value: "Requisito Crítico de Segurança" },
    ],
    connectedIds: ["ax400", "br72", "t388", "eco1142"],
  },
  {
    id: "eco1142",
    name: "Alteração Proposta ECO-1142",
    code: "ECO-1142",
    category: "alteracao",
    status: "Em Análise de Impacto",
    x: 74,
    y: 35,
    description: "Proposta de substituição do rolamento BR-72 pelo modelo de alta capacidade térmica BR-81.",
    metadata: [
      { label: "Tipo", value: "Engenharia de Alteração (ECO)" },
      { label: "Impacto Previsto", value: "7 subsistemas afetados" },
      { label: "Investigação Origem", value: "INV-0321" },
    ],
    connectedIds: ["br72", "inv0321", "req0082", "br81", "timken"],
  },
  {
    id: "br81",
    name: "Rolamento Reforçado BR-81",
    code: "BR-81",
    category: "componente",
    status: "Candidato Homologado",
    x: 88,
    y: 22,
    description: "Rolamento com gaiola de PEEK e anel cerâmico Si3N4 com folga radial C3.",
    metadata: [
      { label: "Capacidade de Carga C0", value: "+28% vs BR-72" },
      { label: "Temperatura Limite", value: "145°C contínuos" },
      { label: "Ajuste de Alojamento", value: "Requer usinagem H6" },
    ],
    connectedIds: ["eco1142", "timken"],
  },
  {
    id: "timken",
    name: "Timken Industrial Systems",
    code: "FORN-TMK",
    category: "fornecedor",
    status: "Fornecedor Homologado",
    x: 78,
    y: 12,
    description: "Fabricante global de componentes de precisão e rolamentos especiais aeroespaciais.",
    metadata: [
      { label: "Lead Time de Envio", value: "6 semanas" },
      { label: "Certificação", value: "ISO 9001 / AS9100" },
      { label: "Histórico de Falhas", value: "0 não-conformidades em 24 meses" },
    ],
    connectedIds: ["center", "br72", "eco1142", "br81"],
  },
  {
    id: "arisawa",
    name: "Dr. Marcus Arisawa",
    code: "ENG-8812",
    category: "pessoa",
    status: "Especialista Principal",
    x: 70,
    y: 65,
    description: "Engenheiro-chefe de Dinâmica de Rotores e Turbomáquinas com 22 anos na empresa.",
    metadata: [
      { label: "Área de Domínio", value: "Tribologia & Confiabilidade" },
      { label: "Decisões Validadas", value: "314 pareceres no Company Graph" },
      { label: "Status na Minerva", value: "Autoridade Técnica Validada" },
    ],
    connectedIds: ["center", "inv0321", "pop14"],
  },
  {
    id: "pop14",
    name: "Procedimento POP-MAN-014",
    code: "POP-MAN-014",
    category: "documento",
    status: "Instrução de Trabalho",
    x: 72,
    y: 84,
    description: "Procedimento operacional padrão de montagem e pré-carga de mancais rotativos.",
    metadata: [
      { label: "Torque Recomendado", value: "48 Nm ± 2 Nm" },
      { label: "Revisão Vigente", value: "Rev 03 (2023)" },
      { label: "Impacto no ECO", value: "Necessita revisão para BR-81" },
    ],
    connectedIds: ["center", "arisawa", "br72"],
  },
];

// Curated story path that walks through the entire investigation chain
const CAUSAL_PATH_IDS = [
  "ax400",
  "falha_temp",
  "inv0321",
  "hip_lub",
  "tr209",
  "t388",
  "br72",
  "eco1142",
  "br81",
];

export function CompanyGraphDemo() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("ax400");
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<
    "all" | "causal_path" | "falhas" | "alteracoes" | "testes"
  >("causal_path");
  const [recentEventIndex, setRecentEventIndex] = useState(0);

  const selectedNode = useMemo(
    () => ASTERON_NODES.find((n) => n.id === selectedNodeId) || ASTERON_NODES[1],
    [selectedNodeId]
  );

  // Active highlighted nodes based on filter or hover/selection
  const highlightedNodeIds = useMemo(() => {
    if (hoveredNodeId) {
      const node = ASTERON_NODES.find((n) => n.id === hoveredNodeId);
      return new Set([hoveredNodeId, ...(node?.connectedIds || [])]);
    }
    if (activeFilter === "causal_path") {
      return new Set(CAUSAL_PATH_IDS);
    }
    if (activeFilter === "falhas") {
      return new Set(["falha_temp", "inv0321", "hip_lub", "hip_carga", "tr209"]);
    }
    if (activeFilter === "alteracoes") {
      return new Set(["eco1142", "br81", "br72", "req0082", "timken", "pop14"]);
    }
    if (activeFilter === "testes") {
      return new Set(["t388", "tr209", "req0082", "lx22", "br72"]);
    }
    return new Set(ASTERON_NODES.map((n) => n.id));
  }, [hoveredNodeId, activeFilter]);

  // Edges to render
  const edges = useMemo(() => {
    const list: { from: GraphNode; to: GraphNode; isCausal: boolean; key: string }[] = [];
    const seen = new Set<string>();

    ASTERON_NODES.forEach((node) => {
      node.connectedIds.forEach((targetId) => {
        const target = ASTERON_NODES.find((n) => n.id === targetId);
        if (!target) return;
        const key = [node.id, target.id].sort().join("---");
        if (seen.has(key)) return;
        seen.add(key);

        const isCausal =
          CAUSAL_PATH_IDS.includes(node.id) && CAUSAL_PATH_IDS.includes(target.id);
        list.push({ from: node, to: target, isCausal, key });
      });
    });
    return list;
  }, []);

  const recentEvents = [
    {
      time: "Há 12 min",
      text: "ECO-1142 associado ao Rolamento BR-72 e submetido para Análise de Impacto.",
      tag: "Alteração",
    },
    {
      time: "Há 34 min",
      text: "Dr. M. Arisawa validou a hipótese HIP-01 com base na Seção 4.3 do laudo TR-209.",
      tag: "Validação",
    },
    {
      time: "Há 1 hora",
      text: "Teste T-388 correlacionado automaticamente com anomalia de temperatura FL-902.",
      tag: "Relação Detectada",
    },
  ];

  return (
    <div
      id="company-graph"
      className="relative rounded-2xl border border-border/80 bg-card/60 backdrop-blur-md shadow-lg overflow-hidden transition-all duration-300"
    >
      {/* Graph Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 px-5 py-4 border-b border-border/70 bg-muted/40">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-[#163F35]/10 dark:bg-[#34D399]/15 border border-[#163F35]/20">
            <Network className="w-5 h-5 text-[#163F35] dark:text-[#34D399]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold tracking-tight text-foreground font-sans">
                Company Graph: Asteron Industries
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Grafo Ativo
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono text-muted-foreground">
                (Ambiente Demonstrativo)
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              Navegue pelas conexões entre produtos, falhas, requisitos, testes e alterações de engenharia.
            </p>
          </div>
        </div>

        {/* Path & Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-muted-foreground mr-1 hidden sm:inline-flex items-center gap-1">
            <Filter className="w-3 h-3" /> Visualização:
          </span>
          <button
            onClick={() => setActiveFilter("causal_path")}
            className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all cursor-pointer ${
              activeFilter === "causal_path"
                ? "bg-[#163F35] text-white shadow-xs font-medium dark:bg-[#2DD4BF] dark:text-slate-950"
                : "bg-card border border-border/70 text-muted-foreground hover:text-foreground"
            }`}
          >
            Cadeia Causal AX-400
          </button>
          <button
            onClick={() => setActiveFilter("falhas")}
            className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all cursor-pointer ${
              activeFilter === "falhas"
                ? "bg-[#163F35] text-white shadow-xs font-medium dark:bg-[#2DD4BF] dark:text-slate-950"
                : "bg-card border border-border/70 text-muted-foreground hover:text-foreground"
            }`}
          >
            Falhas & Hipóteses
          </button>
          <button
            onClick={() => setActiveFilter("alteracoes")}
            className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all cursor-pointer ${
              activeFilter === "alteracoes"
                ? "bg-[#163F35] text-white shadow-xs font-medium dark:bg-[#2DD4BF] dark:text-slate-950"
                : "bg-card border border-border/70 text-muted-foreground hover:text-foreground"
            }`}
          >
            Impacto ECO-1142
          </button>
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all cursor-pointer ${
              activeFilter === "all"
                ? "bg-[#163F35] text-white shadow-xs font-medium dark:bg-[#2DD4BF] dark:text-slate-950"
                : "bg-card border border-border/70 text-muted-foreground hover:text-foreground"
            }`}
          >
            Todos os Nós
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas & Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px] lg:min-h-[560px]">
        {/* Left: The Visual Graph Canvas */}
        <div className="relative lg:col-span-8 p-3 sm:p-5 flex flex-col justify-between overflow-hidden bg-dot-grid">
          {/* Legend Strip */}
          <div className="flex flex-wrap items-center gap-2 mb-3 text-[11px] font-mono text-muted-foreground select-none">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Produto
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-teal-500" /> Componente
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-rose-500" /> Falha
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" /> Hipótese
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-500" /> Teste
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-purple-500" /> ECO
            </span>
            <span className="ml-auto text-[10px] hidden md:inline text-muted-foreground/80">
              Passe o mouse para traçar conexões • Clique para inspecionar
            </span>
          </div>

          {/* SVG Graph Viewport */}
          <div className="relative w-full h-[380px] sm:h-[440px] rounded-xl border border-border/50 bg-background/60 shadow-inner overflow-hidden">
            {/* SVG Connecting Lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.7" />
                </linearGradient>
                <linearGradient id="causalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              {edges.map(({ from, to, isCausal, key }) => {
                const isSelected =
                  highlightedNodeIds.has(from.id) && highlightedNodeIds.has(to.id);
                const strokeColor = isSelected
                  ? isCausal
                    ? "url(#causalGrad)"
                    : "#14B8A6"
                  : "var(--border)";
                const strokeWidth = isSelected ? (isCausal ? 0.7 : 0.5) : 0.2;
                const strokeOpacity = isSelected ? 0.9 : 0.25;

                return (
                  <g key={key}>
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      strokeOpacity={strokeOpacity}
                      strokeDasharray={isCausal ? "1 0.8" : undefined}
                      className={isCausal && isSelected ? "animate-pulse" : ""}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Render Nodes as Interactive Divs on top of SVG */}
            {ASTERON_NODES.map((node) => {
              const isSelected = selectedNodeId === node.id;
              const isHovered = hoveredNodeId === node.id;
              const isHighlighted = highlightedNodeIds.has(node.id);
              const isCenter = node.id === "center";
              const cat = CATEGORY_STYLES[node.category];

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
                  className={`absolute z-10 cursor-pointer select-none transition-all duration-300 group ${
                    isHighlighted ? "opacity-100 scale-100" : "opacity-35 scale-90"
                  }`}
                >
                  {/* Central Node Special Styling */}
                  {isCenter ? (
                    <div
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border shadow-md font-mono text-xs transition-all ${
                        isSelected
                          ? "bg-[#163F35] text-white border-emerald-400 ring-2 ring-emerald-400/40"
                          : "bg-card border-[#163F35]/40 text-foreground hover:border-[#163F35]"
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="font-semibold tracking-wider uppercase">
                        {node.name}
                      </span>
                    </div>
                  ) : (
                    /* Standard Node */
                    <div
                      className={`flex items-center gap-1.5 px-2 py-1 rounded-md border text-[11px] font-mono shadow-xs backdrop-blur-xs transition-all ${
                        isSelected
                          ? "bg-[#163F35] text-white border-emerald-400 ring-2 ring-emerald-500/40 scale-110 z-20"
                          : isHovered
                            ? "bg-card border-foreground/50 text-foreground scale-105 z-20"
                            : `${cat.bg} ${cat.border} text-foreground/90 hover:border-foreground/40`
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: cat.dot }}
                      />
                      <span className="font-medium whitespace-nowrap truncate max-w-[110px] sm:max-w-[140px]">
                        {node.code}
                      </span>
                    </div>
                  )}

                  {/* Micro Tooltip on Hover */}
                  {isHovered && !isCenter && (
                    <div className="absolute left-1/2 -top-7 -translate-x-1/2 px-2 py-0.5 rounded bg-foreground text-background text-[10px] font-mono whitespace-nowrap z-30 pointer-events-none shadow-md">
                      {node.name}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Real-time Ticker */}
          <div className="mt-3 flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-muted/60 border border-border/60 text-xs font-mono">
            <div className="flex items-center gap-2 truncate">
              <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 animate-pulse" />
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider shrink-0">
                {recentEvents[recentEventIndex].tag}:
              </span>
              <span className="truncate text-foreground text-[11px]">
                {recentEvents[recentEventIndex].text}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[10px] text-muted-foreground">
                {recentEvents[recentEventIndex].time}
              </span>
              <button
                onClick={() =>
                  setRecentEventIndex((prev) => (prev + 1) % recentEvents.length)
                }
                className="text-[10px] underline text-muted-foreground hover:text-foreground cursor-pointer"
              >
                Próximo
              </button>
            </div>
          </div>
        </div>

        {/* Right: Inspector Detail Panel */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-border/80 p-5 bg-card/40 flex flex-col justify-between">
          <div>
            {/* Selected Node Category Badge */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium ${
                  CATEGORY_STYLES[selectedNode.category].bg
                } ${CATEGORY_STYLES[selectedNode.category].color} border ${
                  CATEGORY_STYLES[selectedNode.category].border
                }`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: CATEGORY_STYLES[selectedNode.category].dot,
                  }}
                />
                {CATEGORY_STYLES[selectedNode.category].label}
              </span>
              <span className="text-[11px] font-mono text-muted-foreground">
                ID: {selectedNode.code}
              </span>
            </div>

            {/* Title and Status */}
            <h4 className="text-base font-semibold text-foreground tracking-tight">
              {selectedNode.name}
            </h4>
            {selectedNode.status && (
              <div className="mt-1 flex items-center gap-1.5 text-xs font-mono text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{selectedNode.status}</span>
              </div>
            )}

            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {selectedNode.description}
            </p>

            {/* Key Technical Metadata */}
            <div className="mt-4 pt-3 border-t border-border/70 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                Metadados Operacionais
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {selectedNode.metadata.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between py-1 px-2 rounded bg-muted/40 text-[11px] font-mono"
                  >
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="text-foreground font-medium text-right truncate max-w-[160px]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Connected Nodes List (Clickable!) */}
            <div className="mt-4 pt-3 border-t border-border/70">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                Conexões Diretas ({selectedNode.connectedIds.length})
              </span>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedNode.connectedIds.map((targetId) => {
                  const target = ASTERON_NODES.find((n) => n.id === targetId);
                  if (!target) return null;
                  return (
                    <button
                      key={targetId}
                      onClick={() => setSelectedNodeId(targetId)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded bg-muted/70 hover:bg-muted border border-border/70 text-[10px] font-mono text-foreground transition-colors cursor-pointer"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          backgroundColor: CATEGORY_STYLES[target.category].dot,
                        }}
                      />
                      <span>{target.code}</span>
                      <ChevronRight className="w-2.5 h-2.5 text-muted-foreground" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Associated Source Evidence Document */}
            {selectedNode.evidenceDoc && (
              <div className="mt-4 p-2.5 rounded-lg border border-border/80 bg-muted/30">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-foreground font-medium truncate">
                    <FileText className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">{selectedNode.evidenceDoc}</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold uppercase">
                    Rastreado
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Actions at bottom of panel */}
          <div className="mt-5 pt-3 border-t border-border/70 flex flex-col gap-2">
            <a
              href="#investigate"
              className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-md bg-[#163F35] dark:bg-[#1F5143] hover:bg-[#12332B] dark:hover:bg-[#256150] text-white text-xs font-medium transition-colors"
            >
              <span>Investigar esta anomalia</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="#impact"
              className="w-full inline-flex items-center justify-center gap-2 py-1.5 px-3 rounded-md border border-border bg-card hover:bg-muted text-foreground text-xs font-medium transition-colors"
            >
              <span>Simular impacto sistêmico</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
