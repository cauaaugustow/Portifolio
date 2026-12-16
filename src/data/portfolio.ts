export interface ArchitectureNode {
  layer: "Client" | "API" | "Database" | "Infra";
  title: string;
  tech: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  year: string;
  featured?: boolean;
  metrics: { label: string; value: string }[];
  stack: string[];
  challengeSummary: string;
  problem: string;
  architectureDecisions: string[];
  architectureFlow: ArchitectureNode[];
  links: {
    live?: string;
    repo: string;
  };
}

export interface StackItem {
  name: string;
  role: string;
  inProduction: boolean;
  highlight: string;
}

export interface StackLayer {
  id: string;
  label: string;
  code: string;
  description: string;
  items: StackItem[];
}

export interface TimelineEntry {
  id: string;
  type: "experience" | "education";
  period: string;
  role: string;
  organization: string;
  summary: string;
  impacts: string[];
  tags: string[];
}

export const PROFILE = {
  name: "Cauã Augusto",
  role: "Desenvolvedor Full-Stack",
  availability: "Disponível para projetos e oportunidades",
  headline:
    "Construo sistemas web resilientes, APIs escaláveis e interfaces de alta precisão.",
  subheadline:
    "Engenharia ponta a ponta com TypeScript, React, Next.js, Node.js, Kotlin/Spring e bancos relacionais — do modelo de dados ao deploy containerizado.",
  location: "Brasil · Remoto",
  email: "contato@cauaaugusto.dev",
  links: {
    github: "https://github.com/cauaaugustow",
    linkedin: "https://www.linkedin.com/in/cauaaugusto",
  },
} as const;

export const HERO_LAYERS = [
  {
    id: "frontend",
    label: "Front-end",
    command: "next build --turbo",
    endpoint: "App Router · RSC · TypeScript",
    latency: "42ms TTFB",
    code: `// src/app/orders/page.tsx — Server Component + Streaming
export default async function OrdersPage() {
  const snapshot = await getOrderMetrics({ cache: "revalidate" });
  return <MetricsGrid data={snapshot} optimisticUpdates />;
}`,
    highlights: ["Next.js App Router", "React 19", "TypeScript Strict", "Design Systems"],
  },
  {
    id: "backend",
    label: "Back-end",
    command: "POST /api/v1/transactions",
    endpoint: "Node.js / Express · Kotlin / Spring",
    latency: "18ms p95",
    code: `// Transação atômica com idempotência e validação de domínio
const receipt = await prisma.$transaction(async (tx) => {
  await assertIdempotencyKey(tx, payload.requestId);
  return tx.ledgerEntry.create({ data: validatedEntry });
});`,
    highlights: ["REST APIs", "Node.js & Express", "Kotlin & Spring Boot", "Prisma ORM"],
  },
  {
    id: "infra",
    label: "Dados & Infra",
    command: "docker compose up -d --build",
    endpoint: "PostgreSQL · MySQL · Docker",
    latency: "99.95% uptime",
    code: `# Multi-stage build + healthcheck isolado em rede interna
services:
  api:
    build: { context: ., target: runner }
    depends_on: { postgres: { condition: service_healthy } }`,
    highlights: ["PostgreSQL", "MySQL", "Docker Multi-Stage", "CI/CD & Segurança"],
  },
] as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "pulseops",
    slug: "pulseops-commerce-engine",
    name: "PulseOps — Motor de Pedidos & Observabilidade",
    tagline:
      "Plataforma full-stack para processamento de pedidos em tempo real com controle concorrente de estoque.",
    category: "Full-Stack · Arquitetura Distribuída",
    year: "2026",
    featured: true,
    metrics: [
      { label: "Latência p95", value: "24ms" },
      { label: "Consistência", value: "100% ACID" },
      { label: "Deploy", value: "Dockerized" },
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Docker",
    ],
    challengeSummary:
      "Eliminação de race conditions em reservas simultâneas de estoque e redução de 68% no tempo de consultas analíticas.",
    problem:
      "Em picos de acesso, múltiplas requisições concorrentes de checkout liam o mesmo saldo de estoque simultaneamente, gerando overselling e relatórios administrativos lentos por falta de indexação composta.",
    architectureDecisions: [
      "Implementação de transações isoladas no PostgreSQL com bloqueio otimista via versionamento de linha para garantir integridade do estoque.",
      "Separação clara entre rotas de escrita (REST API Express com validação Zod) e leituras agregadas com índices compostos e paginação por cursor.",
      "Empacotamento em containers Docker multi-stage com variáveis de ambiente validadas na inicialização e healthchecks automatizados.",
    ],
    architectureFlow: [
      {
        layer: "Client",
        title: "Next.js Dashboard",
        tech: "React · TypeScript",
        detail: "SSR + mutações otimistas",
      },
      {
        layer: "API",
        title: "REST API Express",
        tech: "Node.js · JWT · Zod",
        detail: "Rate limit & regras de domínio",
      },
      {
        layer: "Database",
        title: "PostgreSQL + Prisma",
        tech: "ACID · Cursor Pagination",
        detail: "Índices compostos & locks",
      },
      {
        layer: "Infra",
        title: "Docker Compose",
        tech: "Multi-stage · CI/CD",
        detail: "Build enxuto & healthcheck",
      },
    ],
    links: {
      live: "https://pulseops-demo.cauaaugusto.dev",
      repo: "https://github.com/cauaaugustow",
    },
  },
  {
    id: "finledger",
    slug: "finledger-api",
    name: "FinLedger — API Financeira Multi-Tenant",
    tagline:
      "Serviço backend em Kotlin e Spring Boot para conciliação de lançamentos, webhooks idempotentes e auditoria.",
    category: "Back-end · Enterprise API",
    year: "2026",
    metrics: [
      { label: "Idempotência", value: "Zero duplicidade" },
      { label: "Cobertura", value: "Testes de integração" },
    ],
    stack: ["Kotlin", "Spring Boot", "REST API", "MySQL", "Docker", "React"],
    challengeSummary:
      "Garantia de consistência contábil (double-entry) e proteção contra reenvio duplicado de webhooks de pagamento.",
    problem:
      "Integrações de pagamento frequentemente reenviam webhooks em caso de timeout. Sem controle de idempotência e trilha de auditoria imutável, o sistema corria risco de duplicar créditos e dificultar reconciliações.",
    architectureDecisions: [
      "Chaves de idempotência indexadas no MySQL vinculadas ao tenant e ao payload assinado (HMAC) para rejeitar reprocessamentos com segurança.",
      "Arquitetura em camadas (Controller, UseCase, Repository) em Kotlin com Spring Boot, isolando regras financeiras de detalhes de persistência.",
      "Migrações versionadas de schema e ambiente local reproduzível via Docker Compose para testes de integração determinísticos.",
    ],
    architectureFlow: [
      {
        layer: "Client",
        title: "Painel Administrativo",
        tech: "React · TypeScript",
        detail: "Extratos & filtros por tenant",
      },
      {
        layer: "API",
        title: "Spring Boot API",
        tech: "Kotlin · REST · Bean Validation",
        detail: "Idempotência & HMAC check",
      },
      {
        layer: "Database",
        title: "MySQL Relacional",
        tech: "InnoDB · Transações ACID",
        detail: "Ledger imutável + auditoria",
      },
      {
        layer: "Infra",
        title: "Container Runtime",
        tech: "Docker · JVM Tuned",
        detail: "Imagem Alpine + logs JSON",
      },
    ],
    links: {
      live: "https://finledger-demo.cauaaugusto.dev",
      repo: "https://github.com/cauaaugustow",
    },
  },
  {
    id: "devflow",
    slug: "devflow-workspace",
    name: "DevFlow — Workspace de Sprints & RBAC",
    tagline:
      "Aplicação colaborativa inspirada em ferramentas modernas de produto com atalhos de teclado e permissões granulares.",
    category: "Product Engineering · Full-Stack",
    year: "2025",
    metrics: [
      { label: "UX", value: "Keyboard-first" },
      { label: "Auth", value: "RBAC Granular" },
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Docker",
    ],
    challengeSummary:
      "Interface responsiva orientada a teclado com controle de acesso por organização, projeto e papel de usuário.",
    problem:
      "Equipes precisavam alternar entre múltiplas abas lentas para atualizar tarefas e gerenciar permissões por projeto, causando atrito operacional e vazamento acidental de dados entre workspaces.",
    architectureDecisions: [
      "Middleware de autorização RBAC no backend validando escopo de organização em cada endpoint REST antes de tocar o banco.",
      "Command Palette global (Cmd+K) e estado otimista no React para transições instantâneas de status de issues.",
      "Schema relacional normalizado com Prisma e PostgreSQL, utilizando soft-delete e trilha de atividades por workspace.",
    ],
    architectureFlow: [
      {
        layer: "Client",
        title: "Interface Next.js",
        tech: "React · Framer Motion",
        detail: "Cmd+K & atualizações otimistas",
      },
      {
        layer: "API",
        title: "Node.js Service",
        tech: "Express · RBAC Middleware",
        detail: "Isolamento por workspace",
      },
      {
        layer: "Database",
        title: "PostgreSQL",
        tech: "Prisma ORM · Relacional",
        detail: "Permissões & histórico de ações",
      },
      {
        layer: "Infra",
        title: "Deploy Automatizado",
        tech: "Docker · GitHub Actions",
        detail: "Lint, typecheck e build",
      },
    ],
    links: {
      live: "https://devflow-demo.cauaaugusto.dev",
      repo: "https://github.com/cauaaugustow",
    },
  },
];

export const STACK_LAYERS: StackLayer[] = [
  {
    id: "frontend",
    label: "Front-end",
    code: "01 / UI & CLIENT",
    description:
      "Interfaces rápidas, acessíveis e previsíveis com tipagem estrita ponta a ponta.",
    items: [
      {
        name: "TypeScript",
        role: "Linguagem Principal",
        inProduction: true,
        highlight: "Contratos compartilhados entre front-end e API",
      },
      {
        name: "React",
        role: "UI Library",
        inProduction: true,
        highlight: "Arquitetura de componentes, hooks customizados e performance",
      },
      {
        name: "Next.js",
        role: "Framework Full-Stack",
        inProduction: true,
        highlight: "App Router, Server Components, SEO e otimização de bundle",
      },
      {
        name: "Tailwind CSS & Framer Motion",
        role: "Design System & Motion",
        inProduction: true,
        highlight: "Micro-interações fluidas e sistemas visuais consistentes",
      },
    ],
  },
  {
    id: "backend",
    label: "Back-end",
    code: "02 / SERVICES & APIS",
    description:
      "APIs REST bem estruturadas, autenticação segura e regras de negócio testáveis.",
    items: [
      {
        name: "Node.js",
        role: "Runtime Server-Side",
        inProduction: true,
        highlight: "Serviços assíncronos de baixa latência em TypeScript",
      },
      {
        name: "Express",
        role: "HTTP & Middlewares",
        inProduction: true,
        highlight: "REST APIs modulares, validação de payloads e rate limiting",
      },
      {
        name: "REST API Design",
        role: "Arquitetura de Integração",
        inProduction: true,
        highlight: "Versionamento, paginação, idempotência e contratos claros",
      },
      {
        name: "Kotlin / Spring Boot",
        role: "Serviços JVM",
        inProduction: true,
        highlight: "APIs corporativas robustas com injeção de dependência e ACID",
      },
    ],
  },
  {
    id: "database",
    label: "Banco de Dados & ORM",
    code: "03 / DATA LAYER",
    description:
      "Modelagem relacional sólida, integridade referencial e consultas otimizadas.",
    items: [
      {
        name: "PostgreSQL",
        role: "Banco Relacional",
        inProduction: true,
        highlight: "Transações ACID, índices compostos e queries analíticas",
      },
      {
        name: "MySQL",
        role: "Banco Relacional",
        inProduction: true,
        highlight: "Alta disponibilidade para cargas transacionais e APIs Spring",
      },
      {
        name: "Prisma ORM",
        role: "Data Access & Migrations",
        inProduction: true,
        highlight: "Type-safety no banco, migrations versionadas e transações",
      },
    ],
  },
  {
    id: "devops",
    label: "DevOps & Ferramentas",
    code: "04 / INFRA & DELIVERY",
    description:
      "Ambientes reproduzíveis, automação de qualidade e segurança no ciclo de entrega.",
    items: [
      {
        name: "Docker",
        role: "Containerização",
        inProduction: true,
        highlight: "Builds multi-stage, Docker Compose e paridade dev/prod",
      },
      {
        name: "Git & Conventional Commits",
        role: "Versionamento",
        inProduction: true,
        highlight: "Histórico auditável, code reviews e fluxo de branches limpo",
      },
      {
        name: "CI/CD & Segurança Web",
        role: "Qualidade & Hardening",
        inProduction: false,
        highlight: "Headers de segurança, validação de inputs e pipelines de build",
      },
    ],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: "exp-1",
    type: "experience",
    period: "2025 — Atual",
    role: "Desenvolvedor Full-Stack",
    organization: "Projetos & Engenharia de Produto",
    summary:
      "Arquitetura e desenvolvimento ponta a ponta de aplicações web e APIs REST utilizando ecossistema TypeScript, Node.js, Kotlin/Spring e containers Docker.",
    impacts: [
      "Estruturação de APIs REST com Node.js/Express e Spring Boot priorizando validação estrita, tratamento padronizado de erros e segurança.",
      "Modelagem de bancos relacionais em PostgreSQL e MySQL com Prisma ORM, reduzindo gargalos de consulta com índices adequados.",
      "Padronização de ambientes com Docker para eliminar divergências entre desenvolvimento e produção.",
    ],
    tags: ["TypeScript", "Next.js", "Node.js", "Prisma", "PostgreSQL", "Docker"],
  },
  {
    id: "exp-2",
    type: "experience",
    period: "2024 — 2025",
    role: "Desenvolvedor Back-end & Integrações",
    organization: "Sistemas Web & APIs",
    summary:
      "Construção de serviços de integração, autenticação e automação de fluxos de dados entre front-ends modernos e bancos relacionais.",
    impacts: [
      "Implementação de controle de acesso baseado em papéis (RBAC) e fluxos seguros de autenticação.",
      "Criação de interfaces administrativas em React e TypeScript integradas a APIs REST com foco em usabilidade e velocidade.",
    ],
    tags: ["React", "Express", "Kotlin", "Spring Boot", "MySQL"],
  },
  {
    id: "edu-1",
    type: "education",
    period: "Formação Contínua",
    role: "Engenharia de Software & Desenvolvimento Full-Stack",
    organization: "Estudos Avançados em Arquitetura Web",
    summary:
      "Aprofundamento prático em arquitetura de sistemas, estruturas de dados, bancos relacionais, design de APIs e boas práticas de engenharia.",
    impacts: [
      "Foco em Clean Architecture, padrões de projeto, testes automatizados e performance web.",
      "Construção de projetos autorais completos documentados com decisões técnicas e deploy containerizado.",
    ],
    tags: ["Arquitetura", "SQL", "REST", "Clean Code"],
  },
];
