import { useState, useEffect } from "react";
import { saveMinervaLead } from "@/lib/leads";
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Building2,
  AlertTriangle,
  Factory,
  Clock,
  Sparkles,
} from "lucide-react";

export interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
  sourceCta?: string;
}

interface DiagnosticFormData {
  // Etapa 1
  name: string;
  email: string;
  phone: string;
  role: string;
  roleOther: string;
  company: string;

  // Etapa 2
  industry: string;
  companySize: string;
  challenges: string[];
  currentSituation: string;
  problemDescription: string;
  impactTypes: string[];
  privacyConsent: boolean;
}

const INITIAL_FORM: DiagnosticFormData = {
  name: "",
  email: "",
  phone: "",
  role: "",
  roleOther: "",
  company: "",
  industry: "",
  companySize: "",
  challenges: [],
  currentSituation: "",
  problemDescription: "",
  impactTypes: [],
  privacyConsent: false,
};

export function DiagnosticModal({
  isOpen,
  onClose,
  sourceCta = "hero",
}: DiagnosticModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<DiagnosticFormData>(INITIAL_FORM);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      // Track start event
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("minerva_analytics", {
            detail: {
              event: "form_started",
              source: sourceCta,
              timestamp: new Date().toISOString(),
            },
          })
        );
      }
    }
  }, [isOpen, sourceCta]);

  if (!isOpen) return null;

  const roleOptions = [
    "CEO / Fundador",
    "Diretor",
    "Gerente",
    "Engenharia",
    "Manutenção",
    "Confiabilidade",
    "Produção",
    "Operações",
    "Qualidade",
    "Suprimentos",
    "TI / Dados",
    "Melhoria Contínua",
    "Outro",
  ];

  const industryOptions = [
    "Indústria de transformação",
    "Metal-mecânico",
    "Automotivo",
    "Aeroespacial",
    "Alimentos e bebidas",
    "Químico",
    "Farmacêutico",
    "Energia",
    "Mineração",
    "Logística",
    "Construção",
    "Tecnologia",
    "Outro",
  ];

  const sizeOptions = [
    "1–20 funcionários (1 planta)",
    "21–50 funcionários",
    "51–200 funcionários (1–2 plantas)",
    "201–500 funcionários",
    "501–1.000 funcionários (multi-planta)",
    "Mais de 1.000 funcionários (corporativo)",
  ];

  const challengeOptions = [
    "Falhas em máquinas ou equipamentos",
    "Gargalos de produção",
    "Atrasos e backlog",
    "Manutenção e confiabilidade",
    "Dependência de fornecedores",
    "Processos pouco eficientes",
    "Falta de integração entre áreas",
    "Conhecimento concentrado em poucas pessoas",
    "Baixa visibilidade sobre a operação",
    "Outro",
  ];

  const situationOptions = [
    "Já temos um problema crítico acontecendo.",
    "Queremos prevenir problemas futuros e paradas.",
    "Queremos aumentar nossa capacidade produtiva.",
    "Queremos entender melhor as dependências da operação.",
    "Estamos explorando novas tecnologias industriais.",
  ];

  const impactOptions = [
    "Paradas de linha",
    "Atrasos de entrega",
    "Retrabalho",
    "Custos imprevistos",
    "Perda de capacidade",
    "Risco operacional",
  ];

  const toggleChallenge = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      challenges: prev.challenges.includes(item)
        ? prev.challenges.filter((c) => c !== item)
        : [...prev.challenges, item],
    }));
  };

  const toggleImpact = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      impactTypes: prev.impactTypes.includes(item)
        ? prev.impactTypes.filter((c) => c !== item)
        : [...prev.impactTypes, item],
    }));
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!formData.name.trim()) {
      setValidationError("Por favor, preencha seu nome completo.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setValidationError("Por favor, insira um e-mail válido.");
      return;
    }
    if (!formData.company.trim()) {
      setValidationError("Por favor, informe o nome da sua empresa.");
      return;
    }
    if (!formData.role) {
      setValidationError("Por favor, selecione seu cargo ou função.");
      return;
    }

    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("minerva_analytics", {
          detail: {
            event: "form_step_1_completed",
            source: sourceCta,
            company: formData.company,
            role: formData.role,
          },
        })
      );
    }

    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!formData.industry) {
      setValidationError("Por favor, selecione o setor da sua empresa.");
      return;
    }
    if (!formData.currentSituation) {
      setValidationError("Por favor, selecione a opção que melhor descreve sua situação atual.");
      return;
    }
    if (!formData.privacyConsent) {
      setValidationError("Por favor, confirme o aceite para contato com a Minerva.");
      return;
    }

    // Salvar e estruturar lead via serviço Minerva Leads
    saveMinervaLead({
      source_cta: sourceCta,
      personal: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "Não informado",
        role: formData.role === "Outro" ? formData.roleOther : formData.role,
        company: formData.company,
      },
      operation: {
        industry: formData.industry,
        company_size: formData.companySize || "Não especificado",
        challenges: formData.challenges,
        current_situation: formData.currentSituation,
        problem_description: formData.problemDescription || "Não detalhado",
        impact_types: formData.impactTypes,
      },
      tracking: {
        referrer: typeof document !== "undefined" ? document.referrer : "",
        page: typeof window !== "undefined" ? window.location.pathname : "/",
      },
    }).then((lead) => {
      // Disparar evento analítico de conversão
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("minerva_analytics", {
            detail: {
              event: "form_submitted",
              lead_id: lead.lead_id,
              company: lead.personal.company,
              score: lead.score,
              challenges_count: lead.operation.challenges.length,
            },
          })
        );
      }
    });

    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/70 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl my-auto rounded-2xl border border-border/80 bg-card text-foreground shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header Bar with Progress Indicator */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/70 bg-muted/40">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#1D493B] dark:text-[#72B596] font-bold">
              Minerva Diagnóstico Operacional
            </span>
          </div>

          <div className="flex items-center gap-3">
            {!submitted && (
              <span className="text-xs font-mono text-muted-foreground">
                Etapa {step} de 2
              </span>
            )}
            <button
              onClick={onClose}
              aria-label="Fechar janela"
              className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Bar Line */}
        {!submitted && (
          <div className="w-full h-1 bg-muted">
            <div
              className="h-full bg-[#1D493B] dark:bg-[#72B596] transition-all duration-300"
              style={{ width: step === 1 ? "50%" : "100%" }}
            />
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto">
          {validationError && (
            <div className="mb-5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs font-mono text-rose-700 dark:text-rose-400 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {!submitted ? (
            step === 1 ? (
              /* ETAPA 1 — SOBRE VOCÊ */
              <form onSubmit={handleStep1Submit} className="space-y-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight font-sans">
                    Vamos entender sua operação.
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Leva menos de 2 minutos. Essas informações nos ajudam a preparar uma conversa realmente relevante para sua empresa.
                  </p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div>
                    <label className="block text-xs font-mono text-foreground mb-1">
                      Nome Completo *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex: Carlos Eduardo Silveira"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1D493B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-mono text-foreground mb-1">
                        E-mail Corporativo *
                      </label>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="voce@empresa.com.br"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1D493B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-foreground mb-1">
                        Telefone / WhatsApp (Opcional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+55 (11) 99999-9999"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1D493B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-mono text-foreground mb-1">
                        Empresa *
                      </label>
                      <input
                        required
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Nome da sua indústria"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1D493B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-foreground mb-1">
                        Cargo / Função *
                      </label>
                      <select
                        required
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1D493B]"
                      >
                        <option value="">Selecione sua função...</option>
                        {roleOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {formData.role === "Outro" && (
                    <div>
                      <label className="block text-xs font-mono text-foreground mb-1">
                        Especifique seu cargo
                      </label>
                      <input
                        type="text"
                        value={formData.roleOther}
                        onChange={(e) => setFormData({ ...formData, roleOther: e.target.value })}
                        placeholder="Ex: Consultor de Produtividade"
                        className="w-full px-3.5 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1D493B]"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-border/70">
                  <span className="text-[11px] font-mono text-muted-foreground">
                    Etapa 1 de 2 • Menos de 2 minutos
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#1D493B] dark:bg-[#2D6653] hover:bg-[#15362C] text-white text-xs sm:text-sm font-medium transition-all cursor-pointer"
                  >
                    <span>Continuar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              /* ETAPA 2 — SOBRE A OPERAÇÃO */
              <form onSubmit={handleStep2Submit} className="space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight font-sans">
                    Onde está o maior desafio hoje?
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                    Ajude-nos a calibrar onde o mapeamento de dependências e pontos de ruptura trará mais retorno imediato.
                  </p>
                </div>

                {/* Setor & Porte */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-mono text-foreground mb-1">
                      Setor da Empresa *
                    </label>
                    <select
                      required
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1D493B]"
                    >
                      <option value="">Selecione o setor...</option>
                      {industryOptions.map((ind) => (
                        <option key={ind} value={ind}>
                          {ind}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-foreground mb-1">
                      Porte da Operação
                    </label>
                    <select
                      value={formData.companySize}
                      onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1D493B]"
                    >
                      <option value="">Selecione o porte aproximado...</option>
                      {sizeOptions.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Desafios Multiselect */}
                <div>
                  <label className="block text-xs font-mono text-foreground mb-2">
                    Qual é o principal problema que você gostaria de enxergar melhor? (Selecione todos que se aplicam)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {challengeOptions.map((item) => {
                      const selected = formData.challenges.includes(item);
                      return (
                        <button
                          type="button"
                          key={item}
                          onClick={() => toggleChallenge(item)}
                          className={`text-left p-2.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                            selected
                              ? "bg-[#1D493B]/10 dark:bg-[#72B596]/15 border-[#1D493B] dark:border-[#72B596] text-foreground font-semibold"
                              : "bg-muted/30 border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted/60"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-3.5 h-3.5 rounded border flex items-center justify-center text-[10px] ${
                                selected
                                  ? "bg-[#1D493B] dark:bg-[#72B596] text-white dark:text-black border-transparent"
                                  : "border-border"
                              }`}
                            >
                              {selected ? "✓" : ""}
                            </span>
                            <span className="truncate">{item}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Situação Atual */}
                <div>
                  <label className="block text-xs font-mono text-foreground mb-2">
                    Qual desses melhor descreve sua situação atual? *
                  </label>
                  <div className="space-y-1.5">
                    {situationOptions.map((sit) => {
                      const selected = formData.currentSituation === sit;
                      return (
                        <button
                          type="button"
                          key={sit}
                          onClick={() => setFormData({ ...formData, currentSituation: sit })}
                          className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all cursor-pointer flex items-center gap-2.5 ${
                            selected
                              ? "bg-[#1D493B] text-white border-[#1D493B] font-medium"
                              : "bg-card border-border/70 text-muted-foreground hover:text-foreground hover:bg-muted/40"
                          }`}
                        >
                          <span
                            className={`w-3 h-3 rounded-full border shrink-0 ${
                              selected ? "bg-white border-white" : "border-border"
                            }`}
                          />
                          <span>{sit}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Campo Mais Importante: Textarea */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-mono text-foreground font-semibold">
                      Conte rapidamente o que mais preocupa você hoje (Máx. 500 caracteres)
                    </label>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {formData.problemDescription.length}/500
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    maxLength={500}
                    value={formData.problemDescription}
                    onChange={(e) =>
                      setFormData({ ...formData, problemDescription: e.target.value })
                    }
                    placeholder="Ex.: Temos uma máquina crítica sem redundância e quando ela para afeta toda a produção... ou nosso prazo de entrega aumentou muito e ainda não sabemos exatamente onde está o gargalo."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-[#1D493B]"
                  />
                </div>

                {/* Impactos causados hoje */}
                <div>
                  <label className="block text-xs font-mono text-muted-foreground mb-1.5">
                    Impactos sentidos hoje na operação (Opcional)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {impactOptions.map((imp) => {
                      const selected = formData.impactTypes.includes(imp);
                      return (
                        <button
                          type="button"
                          key={imp}
                          onClick={() => toggleImpact(imp)}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono border transition-all cursor-pointer ${
                            selected
                              ? "bg-[#D36B63]/15 text-[#D36B63] border-[#D36B63] font-semibold"
                              : "bg-muted/40 border-border/70 text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {imp}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Privacidade e Consentimento */}
                <div className="pt-2 border-t border-border/70 space-y-2">
                  <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.privacyConsent}
                      onChange={(e) =>
                        setFormData({ ...formData, privacyConsent: e.target.checked })
                      }
                      className="mt-0.5 rounded border-border text-[#1D493B] focus:ring-[#1D493B]"
                    />
                    <span>
                      Concordo em ser contatado pela Minerva sobre esta solicitação e compreendo as diretrizes de governança de dados.
                    </span>
                  </label>
                  <p className="text-[10px] font-mono text-muted-foreground/80 pl-6">
                    * Não envie desenhos, segredos industriais ou informações confidenciais neste formulário inicial.
                  </p>
                </div>

                {/* Botões de Ação Etapa 2 */}
                <div className="pt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border text-xs font-mono text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Voltar</span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D493B] dark:bg-[#72B596] hover:bg-[#15362C] dark:hover:bg-[#5da082] text-white dark:text-black text-xs sm:text-sm font-semibold shadow-md transition-all cursor-pointer"
                  >
                    <span>Quero mapear minha operação</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )
          ) : (
            /* TELA DE SUCESSO E QUALIFICAÇÃO */
            <div className="py-6 sm:py-8 text-center space-y-6">
              <div className="mx-auto w-14 h-14 rounded-full bg-[#1D493B]/10 dark:bg-[#72B596]/20 text-[#1D493B] dark:text-[#72B596] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#1D493B] dark:text-[#72B596] font-bold">
                  ✓ Solicitação Recebida
                </span>
                <h3 className="mt-1 text-2xl font-semibold text-foreground tracking-tight font-sans">
                  Agora temos um ponto de partida.
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Nossa equipe analisará as informações da sua operação e entrará em contato para entender onde a Minerva pode gerar mais valor imediato.
                </p>
              </div>

              {/* Resumo dos dados cadastrados */}
              <div className="p-4 rounded-xl border border-border/80 bg-muted/30 text-left space-y-2 text-xs font-mono">
                <div className="flex justify-between border-b border-border/60 pb-1.5">
                  <span className="text-muted-foreground">Empresa:</span>
                  <span className="font-semibold text-foreground">{formData.company}</span>
                </div>
                <div className="flex justify-between border-b border-border/60 pb-1.5">
                  <span className="text-muted-foreground">Contato:</span>
                  <span className="text-foreground">{formData.email}</span>
                </div>
                {formData.challenges.length > 0 && (
                  <div>
                    <span className="text-muted-foreground block mb-1">Focos Selecionados:</span>
                    <div className="flex flex-wrap gap-1">
                      {formData.challenges.slice(0, 3).map((c) => (
                        <span key={c} className="px-1.5 py-0.5 rounded bg-card border text-[10px]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 4 Próximos Passos */}
              <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-left space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#1D493B] dark:text-[#72B596]">
                  Próximos Passos do Diagnóstico
                </span>
                <ol className="text-xs text-muted-foreground space-y-1.5 font-mono">
                  <li>1. Analisamos o contexto preliminar da sua operação.</li>
                  <li>2. Conversamos brevemente com sua equipe técnica/gestão.</li>
                  <li>3. Identificamos o primeiro escopo de mapeamento.</li>
                  <li>4. Definimos onde a Minerva deve começar para gerar retorno rápido.</li>
                </ol>
              </div>

              <button
                onClick={() => {
                  onClose();
                  setSubmitted(false);
                  setStep(1);
                }}
                className="px-6 py-2.5 rounded-lg border border-border bg-card hover:bg-muted text-xs font-mono text-foreground cursor-pointer"
              >
                Voltar para a Minerva
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
