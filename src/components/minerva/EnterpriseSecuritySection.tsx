import {
  ShieldCheck,
  Lock,
  Server,
  FileKey,
  Users,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

export function EnterpriseSecuritySection() {
  const securityPillars = [
    {
      icon: Lock,
      title: "Workspaces Estritamente Isolados",
      description:
        "Cada cliente opera em ambiente segregado com criptografia em repouso e em trânsito (AES-256 / TLS 1.3). Não há vazamento entre organizações.",
    },
    {
      icon: EyeOff,
      title: "Zero Compartilhamento de Dados",
      description:
        "Seus documentos, testes, falhas e hipóteses NUNCA são compartilhados com outros clientes e JAMAIS são usados para treinar modelos de inteligência artificial de terceiros.",
    },
    {
      icon: Users,
      title: "Controle Granular de Acesso (RBAC)",
      description:
        "Defina políticas de visualização e edição por departamento, nível de senioridade ou projeto com restrições confidenciais.",
    },
    {
      icon: FileKey,
      title: "Trilhas de Auditoria Imutáveis",
      description:
        "Cada busca, extração, confirmação de hipótese e parecer técnico possui registro de auditoria com timestamp, usuário e assinatura digital.",
    },
    {
      icon: Server,
      title: "Conexão a Fontes Privadas",
      description:
        "Integração segura com servidores locais, SharePoint, ERPs corporativos e repositórios de engenharia via gateways criptografados.",
    },
    {
      icon: ShieldCheck,
      title: "Arquitetura Corporativa de Segurança",
      description:
        "Projetada com base nas melhores práticas mundiais de governança e segurança da informação para atendimento aos requisitos de TI industrial.",
    },
  ];

  return (
    <section id="seguranca" className="py-20 sm:py-28 border-b border-border/70 bg-muted/20 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#163F35]/10 dark:bg-[#34D399]/10 border border-[#163F35]/20 text-[11px] font-mono text-[#163F35] dark:text-[#34D399] uppercase tracking-wider">
            Confiança & Conformidade
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-foreground font-sans">
            O conhecimento da sua empresa
            <br />
            <span className="text-muted-foreground font-normal">
              continua sendo exclusivamente da sua empresa.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Propriedade intelectual e segredos industriais são o ativo mais precioso da sua engenharia.
            Nossa plataforma foi construída com isolamento e governança de ponta a ponta.
          </p>
        </div>

        {/* Security Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityPillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="p-6 rounded-2xl border border-border/80 bg-card/80 space-y-3 shadow-xs hover:border-[#163F35]/40 transition-all"
              >
                <div className="p-2.5 rounded-lg bg-muted/60 text-[#163F35] dark:text-[#34D399] w-fit">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-foreground font-sans">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Enterprise Compliance Notice */}
        <div className="mt-10 p-5 rounded-xl border border-border/80 bg-background/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Arquitetura preparada para requisitos empresariais de segurança e auditoria corporativa.</span>
          </div>
          <span className="text-foreground font-medium shrink-0">
            Disponível para implantação em Cloud Dedicada ou On-Premise
          </span>
        </div>
      </div>
    </section>
  );
}
