import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Globe2,
  Network,
  Pencil,
  Search,
  ShieldCheck,
  Database,
  Zap,
  Users,
} from "lucide-react";

import logoAsset from "@/assets/minerva-logo.png.asset.json";
import heroImg from "@/assets/hero-network.jpg";
import fragmentedImg from "@/assets/fragmented.jpg";
import mountainsImg from "@/assets/cta-mountains.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Minerva — Ciência conectada para um mundo mais claro" },
      {
        name: "description",
        content:
          "Da fragmentação ao progresso: Minerva conecta conhecimento, pessoas e evidências em um mapa causal aberto, verificável e colaborativo.",
      },
      { property: "og:title", content: "Minerva — Ciência conectada" },
      {
        property: "og:description",
        content:
          "Explore, contribua e valide o conhecimento humano como um sistema causal, com uma comunidade global.",
      },
    ],
  }),
  component: Landing,
});

const nav = [
  "Visão",
  "Como funciona",
  "Soluções",
  "Impacto",
  "Para pesquisadores",
];

const heroPillars = [
  { icon: BookOpen, label: "Ciência\nmais conectada" },
  { icon: Network, label: "Decisões\nmelhores" },
  { icon: Globe2, label: "Um futuro\nmais brilhante" },
];

const problems = [
  "Artigos isolados",
  "Esforços duplicados",
  "Dados dispersos",
  "Falta de contexto",
  "Incentivos desalinhados",
  "Descobertas que não chegam à sociedade",
];

const answers = [
  { icon: Pencil, label: "Contribuição aberta\ne revisão colaborativa" },
  { icon: ShieldCheck, label: "Rastreabilidade\nde evidências" },
  { icon: Users, label: "Governança transparente\ne alinhada a valores" },
  { icon: Globe2, label: "Ciência para\nimpacto real" },
];

const engines = [
  {
    icon: Search,
    title: "Descoberta\nAumentada",
    body: "Encontre conexões inesperadas entre ideias, dados e pessoas.",
  },
  {
    icon: Network,
    title: "Mapas de\nConhecimento",
    body: "Navegue por áreas, problemas e soluções com visão sistêmica.",
  },
  {
    icon: Database,
    title: "Infraestrutura\nde Dados Abertos",
    body: "Dados interoperáveis, seguros e prontos para novos usos.",
  },
  {
    icon: Zap,
    title: "Aplicações\nde Fronteira",
    body: "Da pesquisa à prática, acelerando soluções para desafios globais.",
  },
];

function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="Minerva"
      className={className}
      width={40}
      height={40}
    />
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border/70">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 py-4 lg:px-10">
          <a href="/" className="flex items-center gap-2.5">
            <Logo />
            <span className="font-display text-2xl tracking-tight text-primary">
              Minerva
            </span>
          </a>
          <nav className="ml-6 hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2.5">
            <a
              href="#"
              className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Entrar
            </a>
            <a
              href="#"
              className="hidden rounded-full border border-border px-5 py-2 text-sm font-medium text-primary transition-colors hover:bg-secondary sm:inline-block"
            >
              Criar conta
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-border/70">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1fr_1.05fr] lg:px-10 lg:py-24">
          <div>
            <p className="eyebrow">Conhecimento em maior escala</p>
            <h1 className="mt-6 text-[2.7rem] leading-[1.05] text-primary sm:text-6xl">
              Da fragmentação
              <br />
              ao progresso.
            </h1>
            <p className="mt-7 max-w-md text-[1.0625rem] leading-relaxed text-muted-foreground">
              A Minerva constrói a infraestrutura da ciência para um mundo mais
              inteligente — conectando conhecimento, pessoas e evidências por
              meio de sistemas abertos, verificáveis e orientados a impacto.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explorar a plataforma
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-3 rounded-full border border-border px-7 py-3.5 text-sm font-medium text-primary transition-colors hover:bg-secondary"
              >
                Conheça a visão
              </a>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {heroPillars.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3">
                  <Icon className="h-6 w-6 shrink-0 text-primary/70" strokeWidth={1.3} />
                  <span className="eyebrow whitespace-pre-line leading-relaxed">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src={heroImg}
              alt="Globo formado por uma rede de conexões de conhecimento"
              width={1408}
              height={1104}
              className="w-full mix-blend-multiply"
            />
            <p className="eyebrow absolute right-0 top-2 hidden max-w-[9rem] leading-relaxed xl:block">
              Mapeando a ciência para um mundo melhor
            </p>
          </div>
        </div>
      </section>

      {/* Problema */}
      <section className="border-b border-border/70 bg-muted">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-2 lg:px-10 lg:py-20">
          <div className="relative">
            <img
              src={fragmentedImg}
              alt="Esfera fragmentada representando o conhecimento disperso"
              width={1008}
              height={912}
              loading="lazy"
              className="w-full mix-blend-multiply"
            />
            <div className="pointer-events-none absolute inset-0 hidden lg:block">
              {problems.map((p, i) => (
                <span
                  key={p}
                  className="absolute rounded-md border border-border bg-card px-3 py-1.5 text-xs text-primary shadow-sm"
                  style={{
                    top: `${[8, 8, 40, 44, 78, 82][i]}%`,
                    left: i % 2 === 0 ? "0%" : "auto",
                    right: i % 2 === 1 ? "0%" : "auto",
                    maxWidth: "10rem",
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2 lg:hidden">
              {problems.map((p) => (
                <span
                  key={p}
                  className="rounded-md border border-border bg-card px-3 py-1.5 text-xs text-primary"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:pl-10 lg:pt-10">
            <p className="eyebrow">O desafio</p>
            <h2 className="mt-5 text-4xl leading-tight text-primary sm:text-5xl">
              A ciência ainda
              <br />
              é fragmentada.
            </h2>
            <p className="mt-6 max-w-lg text-[1.0625rem] leading-relaxed text-muted-foreground">
              Conhecimento valioso está espalhado em silos, com pouco contexto,
              difícil de encontrar e ainda mais difícil de conectar. Isso limita
              descobertas, desperdiça recursos e desacelera o progresso que o
              mundo precisa.
            </p>
            <p className="eyebrow rule-gold mt-10 leading-relaxed">
              Grandes perguntas exigem
              <br />
              uma infraestrutura melhor.
            </p>
          </div>
        </div>
      </section>

      {/* Resposta */}
      <section className="bg-deep text-deep-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.1fr_0.9fr_0.7fr] lg:px-10 lg:py-20">
          <div>
            <p className="eyebrow text-deep-foreground/55">A nossa resposta</p>
            <h2 className="mt-5 text-3xl leading-tight sm:text-[2.6rem]">
              Validação colaborativa
              <br />
              e governança para a ciência real.
            </h2>
            <p className="mt-6 max-w-lg leading-relaxed text-deep-foreground/70">
              A Minerva integra pessoas, dados, métodos e resultados em um
              ambiente aberto, com validação colaborativa, trilhas de evidência
              e governança transparente. Ciência mais confiável, reprodutível e
              útil para o mundo.
            </p>
            <a
              href="#"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-deep-foreground px-6 py-3 text-sm font-medium text-deep transition-opacity hover:opacity-90"
            >
              Saiba como funciona
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <ul className="space-y-7 lg:border-l lg:border-deep-foreground/15 lg:pl-10">
            {answers.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-start gap-4">
                <Icon
                  className="mt-0.5 h-6 w-6 shrink-0 text-deep-foreground/70"
                  strokeWidth={1.3}
                />
                <span className="eyebrow whitespace-pre-line leading-relaxed text-deep-foreground/75">
                  {label}
                </span>
              </li>
            ))}
          </ul>
          <blockquote className="text-xl italic leading-relaxed text-deep-foreground/85 lg:border-l lg:border-deep-foreground/15 lg:pl-10">
            “Melhor ciência nasce de sistemas que conectam pessoas, ideias e
            propósito.”
          </blockquote>
        </div>
      </section>

      {/* Motores */}
      <section className="border-b border-border/70">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:px-10 lg:py-20">
          <div>
            <p className="eyebrow">Motores de inovação</p>
            <h2 className="mt-5 text-4xl leading-tight text-primary">
              Infraestrutura para
              <br />
              o próximo salto da ciência.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
              A Minerva acelera descobertas e amplia o impacto do conhecimento
              com um ecossistema de ferramentas, dados e redes que ajudam
              pesquisadores, instituições e sociedade a pensar e construir
              juntos.
            </p>
            <a
              href="#"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Conheça as soluções
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
            {engines.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <Icon className="h-7 w-7 text-primary" strokeWidth={1.3} />
                <h3 className="mt-5 whitespace-pre-line text-lg leading-snug text-primary">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Convite */}
      <section className="relative isolate overflow-hidden text-deep-foreground">
        <img
          src={mountainsImg}
          alt="Montanhas ao amanhecer com uma pessoa observando o horizonte"
          width={1600}
          height={704}
          loading="lazy"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-deep/80" />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1.3fr_0.7fr] lg:px-10 lg:py-28">
          <div>
            <p className="eyebrow text-deep-foreground/60">Um convite</p>
            <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
              Para quem acredita
              <br />
              em um futuro mais inteligente.
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-deep-foreground/75">
              Pesquisadores, criadores, instituições e construtores de soluções:
              vamos ampliar o que a ciência pode fazer — juntos.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#"
                className="group inline-flex items-center gap-3 rounded-full bg-deep-foreground px-6 py-3.5 text-sm font-medium text-deep transition-opacity hover:opacity-90"
              >
                Junte-se à Minerva
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-3 rounded-full border border-deep-foreground/40 px-6 py-3.5 text-sm font-medium text-deep-foreground transition-colors hover:bg-deep-foreground/10"
              >
                Fale com o nosso time
              </a>
            </div>
          </div>
          <div className="lg:border-l lg:border-deep-foreground/20 lg:pl-10">
            <p className="eyebrow leading-loose text-deep-foreground/70">
              Mais conexões.
              <br />
              Mais descobertas.
              <br />
              Um mundo melhor.
            </p>
            <div className="mt-10 flex items-center gap-3">
              <Logo className="h-10 w-10 brightness-0 invert" />
              <span className="font-display text-3xl">Minerva</span>
            </div>
            <p className="eyebrow mt-4 text-deep-foreground/60">
              Ciência para um amanhã mais claro
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-5 py-8 lg:px-10">
          <div className="flex items-center gap-2.5">
            <Logo className="h-7 w-7" />
            <span className="font-display text-lg text-primary">Minerva</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Conhecimento conecta pessoas e possibilidades.
          </p>
          <p className="ml-auto text-xs text-muted-foreground">
            © {new Date().getFullYear()} Minerva
          </p>
        </div>
      </footer>
    </div>
  );
}
