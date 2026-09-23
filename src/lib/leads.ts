/**
 * Minerva Lead Management & Operational Qualification Service
 * 
 * Gerencia o ciclo de vida dos leads coletados na landing page:
 * - Persistência estruturada local (localStorage / fallback em memória)
 * - Formatação de notificação interna para a equipe (E-mail / Slack / WhatsApp)
 * - Lead Scoring preliminar
 * - Suporte a Webhooks (HubSpot, RD Station, Pipedrive, Discord/Slack, Make/n8n)
 */

export interface MinervaLead {
  lead_id: string;
  created_at: string;
  status: "NEW" | "CONTACTED" | "QUALIFIED" | "MEETING" | "PILOT" | "CUSTOMER" | "LOST";
  source_cta: string;
  score: number; // Score calculado internamente

  personal: {
    name: string;
    email: string;
    phone: string;
    role: string;
    company: string;
  };

  operation: {
    industry: string;
    company_size: string;
    challenges: string[];
    current_situation: string;
    problem_description: string;
    impact_types: string[];
  };

  tracking: {
    referrer: string;
    page: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
  };

  notification_formatted: string;
}

/**
 * Calcula um Lead Score interno (0-100) para priorização da equipe comercial
 */
export function calculateLeadScore(lead: Omit<MinervaLead, "lead_id" | "created_at" | "status" | "score" | "notification_formatted">): number {
  let score = 20; // Base score

  // 1. Cargo decisor (+25 pts)
  const roleLower = lead.personal.role.toLowerCase();
  if (roleLower.includes("ceo") || roleLower.includes("fundador") || roleLower.includes("diretor")) {
    score += 25;
  } else if (roleLower.includes("gerente") || roleLower.includes("operações") || roleLower.includes("manutenção")) {
    score += 20;
  } else if (roleLower.includes("engenharia") || roleLower.includes("confiabilidade") || roleLower.includes("qualidade")) {
    score += 15;
  }

  // 2. Setor industrial de alta relevância (+20 pts)
  const highPriorityIndustries = [
    "metal-mecânico",
    "automotivo",
    "aeroespacial",
    "energia",
    "químico",
    "indústria de transformação",
    "mineração",
  ];
  if (highPriorityIndustries.some((i) => lead.operation.industry.toLowerCase().includes(i))) {
    score += 20;
  }

  // 3. Situação de dor crítica atual (+15 pts)
  if (lead.operation.current_situation.includes("Já temos um problema crítico")) {
    score += 20;
  } else if (lead.operation.current_situation.includes("prevenir problemas futuros")) {
    score += 15;
  }

  // 4. Quantidade de desafios e descrição informada (+15 pts)
  if (lead.operation.challenges.length >= 2) {
    score += 10;
  }
  if (lead.operation.problem_description.trim().length > 30) {
    score += 10;
  }

  return Math.min(100, score);
}

/**
 * Formata a notificação interna padrão para envio à equipe técnica
 */
export function formatInternalNotification(lead: MinervaLead): string {
  const dores = lead.operation.challenges.length > 0
    ? lead.operation.challenges.map((c) => `• ${c}`).join("\n")
    : "• Não especificado";

  const impactos = lead.operation.impact_types.length > 0
    ? lead.operation.impact_types.join(", ")
    : "Não informado";

  return `🔔 NOVO LEAD MINERVA — OPERATIONAL INTELLIGENCE
--------------------------------------------------
Nome: ${lead.personal.name}
Empresa: ${lead.personal.company}
Cargo: ${lead.personal.role}
E-mail: ${lead.personal.email}
Telefone: ${lead.personal.phone}
Setor: ${lead.operation.industry}
Porte: ${lead.operation.company_size}
Lead Score: ${lead.score}/100

PRINCIPAIS DORES MAPEADAS:
${dores}

SITUAÇÃO ATUAL:
${lead.operation.current_situation}

IMPACTOS SENTIDOS HOJE:
${impactos}

DESCRIÇÃO DO PROBLEMA:
“${lead.operation.problem_description}”

ORIGEM DO CTA: ${lead.source_cta} (${lead.tracking.page})
DATA: ${new Date(lead.created_at).toLocaleString("pt-BR")}
--------------------------------------------------`;
}

/**
 * Salva o lead e dispara webhooks se configurados
 */
export async function saveMinervaLead(
  rawLead: Omit<MinervaLead, "lead_id" | "created_at" | "status" | "score" | "notification_formatted">
): Promise<MinervaLead> {
  const score = calculateLeadScore(rawLead);
  const created_at = new Date().toISOString();
  const lead_id = `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  const lead: MinervaLead = {
    ...rawLead,
    lead_id,
    created_at,
    status: "NEW",
    score,
    notification_formatted: "",
  };

  lead.notification_formatted = formatInternalNotification(lead);

  // 1. Persistência em localStorage (Navegador)
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("minerva_leads");
      const list: MinervaLead[] = stored ? JSON.parse(stored) : [];
      list.unshift(lead); // Mais recente primeiro
      localStorage.setItem("minerva_leads", JSON.stringify(list));
      console.log("[Minerva CRM] Novo lead salvo localmente:", lead);
      console.log(lead.notification_formatted);
    } catch (err) {
      console.warn("[Minerva CRM] Armazenamento local indisponível:", err);
    }
  }

  // 2. Disparo de Webhook (se houver variável de ambiente configurada no futuro)
  const webhookUrl =
    (typeof process !== "undefined" && process.env?.MINERVA_LEADS_WEBHOOK_URL) ||
    (typeof import.meta !== "undefined" && (import.meta as any).env?.VITE_LEADS_WEBHOOK_URL);

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: lead.notification_formatted,
          lead,
        }),
      });
    } catch (err) {
      console.error("[Minerva Webhook] Erro ao disparar webhook externo:", err);
    }
  }

  return lead;
}

/**
 * Recupera todos os leads salvos localmente
 */
export function getStoredLeads(): MinervaLead[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem("minerva_leads");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}
