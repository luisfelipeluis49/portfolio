import type { CaseStudyDetail } from "./types";

export const caseStudies: Record<string, CaseStudyDetail> = {
  moien: {
    context: {
      en: "Moien operates across Luxembourg and Europe, targeting 2M–10M users across web, iOS, and Android with complex landlord authorization flows and automated multi-party payment splits.",
      pt: "A Moien atua em Luxemburgo e na Europa visando 2M–10M de usuários em web, iOS e Android, com fluxos de autorização de proprietários e divisão automatizada de pagamentos.",
    },
    problem: {
      en: "API bottlenecks slowed core property and booking routes, while running SvelteKit SSR inside mobile Capacitor shells degraded rendering speed on iOS/Android. Meanwhile, a JavaScript Svelte 4 codebase increased regression risk across 6 product surfaces.",
      pt: "Gargalos na API desaceleravam rotas críticas de imóveis e reservas, enquanto rodar SvelteKit SSR dentro de Capacitor degradava a renderização em iOS/Android. Ao mesmo tempo, o código JS em Svelte 4 elevava o risco de regressões em 6 superfícies.",
    },
    architecture: [
      {
        en: "Refactored Node.js / Fastify API routes for 60% faster response times across high-traffic property and sublease workflows.",
        pt: "Refatoração de rotas da API em Node.js / Fastify entregando 60% mais velocidade de resposta em fluxos de imóveis e sublocação.",
      },
      {
        en: "Migrated SvelteKit to Svelte + Vite inside Capacitor for iOS and Android, shifting from SSR to CSR for 200% faster mobile rendering.",
        pt: "Migração de SvelteKit para Svelte + Vite dentro do Capacitor para iOS e Android, trocando SSR por CSR para 200% mais velocidade de renderização.",
      },
      {
        en: "Upgraded the frontend from JavaScript Svelte 4 to strictly typed TypeScript Svelte 5 with a shared design system and Chart.js analytics across 6 surfaces.",
        pt: "Migração do frontend de JS Svelte 4 para TypeScript Svelte 5 com design system compartilhado e gráficos Chart.js em 6 superfícies.",
      },
      {
        en: "Integrated Mangopay wallets/payments for automated revenue splits, Supabase Storage for property media, and third-party real estate APIs.",
        pt: "Integração de carteiras e pagamentos Mangopay para divisão automática de receitas, Supabase Storage e APIs imobiliárias de terceiros.",
      },
    ],
    impact: [
      {
        en: "60% API response time improvement serving a 2M–10M target user base.",
        pt: "Melhoria de 60% no tempo de resposta da API para base alvo de 2M–10M de usuários.",
      },
      {
        en: "200% faster rendering on iOS and Android via Capacitor + Vite CSR architecture.",
        pt: "Renderização 200% mais rápida em iOS e Android com arquitetura CSR em Capacitor + Vite.",
      },
      {
        en: "50% reduction in team bug-fixing time after TypeScript Svelte 5 migration and shared design system rollout.",
        pt: "Redução de 50% no tempo de correção de bugs após migração para TypeScript Svelte 5 e design system compartilhado.",
      },
    ],
    role: {
      en: "Lead Software Engineer & Full Stack Engineer (BAMHUB Media)",
      pt: "Lead Software Engineer & Engenheiro Full Stack (BAMHUB Media)",
    },
  },
  actaz: {
    context: {
      en: "Brazilian law firms typically juggle disconnected tools for their public site, CRM, procedural deadlines, DJEN court gazettes, document management (GED), and trust/firm accounting.",
      pt: "Escritórios de advocacia brasileiros costumam operar ferramentas desconectadas para site institucional, CRM, prazos processuais, DJEN, GED e financeiro.",
    },
    problem: {
      en: "Delivering deterministic legal deadline calculation, strict tenant isolation, auditable financial mutations, and compliance with LGPD/EOAB/CFOAB without operational sprawl across dozens of microservices.",
      pt: "Entregar cálculo determinístico de prazos processuais, isolamento estrito por escritório, auditoria financeira e conformidade LGPD/EOAB/CFOAB sem complexidade operacional excessiva.",
    },
    architecture: [
      {
        en: "Single compiled full-stack binary built with Rust (laravel-rust) paired with Inertia v3, React, TypeScript, and Tailwind CSS v4.",
        pt: "Binário full-stack compilado em Rust (laravel-rust) integrado com Inertia v3, React, TypeScript e Tailwind CSS v4.",
      },
      {
        en: "Shared-schema multi-tenancy scoped by firm_id on PostgreSQL 16+ with pgvector RAG for legal document retrieval.",
        pt: "Multi-tenancy em schema compartilhado isolado por firm_id no PostgreSQL 16+ com RAG via pgvector para busca jurídica.",
      },
      {
        en: "Row-locked financial database triggers ensuring atomic accounting integrity alongside deterministic deadline calculation and DJEN integration.",
        pt: "Triggers financeiros com row-locking garantindo integridade contábil atômica junto ao motor determinístico de prazos e integração DJEN.",
      },
      {
        en: "Hosts the Gammaro & Gonçalves Sociedade de Advogados institutional SSR website as its flagship Site/* module, backed by an automated multi-agent CI workflow.",
        pt: "Hospeda o site institucional SSR da Gammaro & Gonçalves Sociedade de Advogados como módulo Site/* principal, com CI automatizado multi-agente.",
      },
    ],
    impact: [
      {
        en: "545+ commits unifying website SSR, CRM, legal ops, GED, RBAC, and finances in one deployable binary.",
        pt: "545+ commits unificando site SSR, CRM, operações jurídicas, GED, RBAC e financeiro em um único binário.",
      },
      {
        en: "Built-in compliance architecture for LGPD, EOAB, CFOAB, and OAB Provimento 205/2021.",
        pt: "Arquitetura nativa de conformidade para LGPD, EOAB, CFOAB e Provimento OAB 205/2021.",
      },
    ],
    role: {
      en: "Creator & Principal Systems Engineer",
      pt: "Criador & Engenheiro de Sistemas Principal",
    },
  },
  bloodgres: {
    context: {
      en: "Tests, local-first apps and edge code often need PostgreSQL behaviour without running a PostgreSQL server.",
      pt: "Testes, apps local-first e código na edge muitas vezes precisam do comportamento do PostgreSQL sem rodar um servidor PostgreSQL.",
    },
    problem: {
      en: "Keep PostgreSQL's dialect, transactions and network protocol in an engine small enough to embed in a process or a browser tab, so that existing drivers still connect to it.",
      pt: "Manter o dialeto, as transações e o protocolo de rede do PostgreSQL em um motor pequeno o bastante para rodar dentro de um processo ou de uma aba do navegador, de modo que os drivers existentes ainda se conectem.",
    },
    architecture: [
      {
        en: "Database core written from scratch in Blood, with a Rust layer for sockets, sessions and the PostgreSQL v3 wire protocol.",
        pt: "Núcleo do banco escrito do zero em Blood, com uma camada em Rust para sockets, sessões e o protocolo de rede v3 do PostgreSQL.",
      },
      {
        en: "One session model shared by in-process use, the server and the WebAssembly build, which needs no imports from its host.",
        pt: "Um único modelo de sessão para o uso no processo, o servidor e a versão WebAssembly, que não precisa de nenhum import do host.",
      },
      {
        en: "Undo-log MVCC, a compact write-ahead log and built-in vector search compatible with pgvector.",
        pt: "MVCC com undo log, um write-ahead log compacto e busca vetorial integrada, compatível com pgvector.",
      },
      {
        en: "Copy-on-write branches, so each test can get its own copy of a migrated database.",
        pt: "Ramificações copy-on-write, para que cada teste tenha sua própria cópia de um banco já migrado.",
      },
    ],
    impact: [
      {
        en: "In my benchmark, a new in-memory database answers its first query in 0.95 ms.",
        pt: "No meu benchmark, um banco novo em memória responde à primeira consulta em 0,95 ms.",
      },
      {
        en: "In the same benchmark, branching a test database takes 0.69 ms, against 69.89 ms with a PostgreSQL 16 template.",
        pt: "No mesmo benchmark, ramificar um banco de testes leva 0,69 ms, contra 69,89 ms com um template do PostgreSQL 16.",
      },
      {
        en: "Published on crates.io, npm, JSR and PyPI, with a Go connector.",
        pt: "Publicado no crates.io, npm, JSR e PyPI, com um conector para Go.",
      },
    ],
    role: {
      en: "Creator & Systems Engineer",
      pt: "Criador & Engenheiro de Sistemas",
    },
  },
  "blood-pdf": {
    context: {
      en: "Printing HTML to PDF on a server usually means shipping a whole browser, which doesn't fit well on platforms such as Cloudflare Workers.",
      pt: "Imprimir HTML em PDF no servidor normalmente exige levar um navegador inteiro, o que não combina com plataformas como o Cloudflare Workers.",
    },
    problem: {
      en: "Match the layout that Chromium prints, with an engine small and fast enough to run inside a single edge request.",
      pt: "Reproduzir o layout que o Chromium imprime, com um motor pequeno e rápido o bastante para rodar em uma única requisição na edge.",
    },
    architecture: [
      {
        en: "Layout and PDF engine written in Blood and compiled to one WebAssembly file with no imports, so a document can only use CPU time and memory.",
        pt: "Motor de layout e PDF escrito em Blood e compilado para um único arquivo WebAssembly sem imports, de modo que um documento só pode usar CPU e memória.",
      },
      {
        en: "Tests compare the position of every word with Chromium's.",
        pt: "Os testes comparam a posição de cada palavra com a do Chromium.",
      },
      {
        en: "Fonts, WebP, AVIF, math and hyphenation live in separate packages, so the engine stays small.",
        pt: "Fontes, WebP, AVIF, matemática e hifenização ficam em pacotes separados, para o motor continuar pequeno.",
      },
    ],
    impact: [
      {
        en: "On 46 whole pages from real life, 98% of the words agree with Chromium, and 29 pages agree completely.",
        pt: "Em 46 páginas inteiras da vida real, 98% das palavras coincidem com o Chromium, e 29 páginas coincidem por completo.",
      },
      {
        en: "The installed package is 0.74 MB, 25 times smaller than lambda-pdf, my earlier engine.",
        pt: "O pacote instalado tem 0,74 MB, 25 vezes menor que o lambda-pdf, meu motor anterior.",
      },
    ],
    role: {
      en: "Creator & Systems Engineer",
      pt: "Criador & Engenheiro de Sistemas",
    },
  },
  mai: {
    context: {
      en: "A company sale runs through sourcing, due diligence, valuation, negotiation and closing, usually across separate documents and spreadsheets.",
      pt: "A venda de uma empresa passa por originação, due diligence, valuation, negociação e fechamento, normalmente em documentos e planilhas separados.",
    },
    problem: {
      en: "Let AI agents prepare that work while calculations stay deterministic and the decisions that matter stay with people.",
      pt: "Deixar agentes de IA prepararem esse trabalho, mantendo os cálculos determinísticos e as decisões importantes com as pessoas.",
    },
    architecture: [
      {
        en: "Eight agent roles: deal orchestration, sourcing and company checks, buyer matching, financial risk, general due diligence, legal due diligence, negotiation and closing.",
        pt: "Oito papéis de agentes: orquestração do negócio, originação e verificação de empresas, busca de compradores, risco financeiro, due diligence geral, due diligence jurídica, negociação e fechamento.",
      },
      {
        en: "Agent definitions list the actions reserved for people, and agents submit proposals instead of taking them.",
        pt: "As definições dos agentes listam as ações reservadas a pessoas, e os agentes enviam propostas em vez de executá-las.",
      },
      {
        en: "Valuation engines for discounted cash flow, EBITDA, book value and enterprise value, with Brazilian adjustments such as interest on equity (JCP).",
        pt: "Motores de valuation por fluxo de caixa descontado, EBITDA, valor contábil e enterprise value, com ajustes brasileiros como juros sobre capital próprio (JCP).",
      },
      {
        en: "Deno and TypeScript modular monolith on PostgreSQL, with a Next.js workspace.",
        pt: "Monólito modular em Deno e TypeScript sobre PostgreSQL, com um espaço de trabalho em Next.js.",
      },
    ],
    impact: [
      {
        en: "One check covers the API and agent tests, the interface tests, the Next.js build and Storybook.",
        pt: "Uma única verificação cobre os testes da API e dos agentes, os testes da interface, o build do Next.js e o Storybook.",
      },
      {
        en: "In development: it runs locally with demo data, and its risk model is a reference trained on synthetic data.",
        pt: "Em desenvolvimento: roda localmente com dados de demonstração, e o modelo de risco é uma referência treinada com dados sintéticos.",
      },
    ],
    role: {
      en: "Full-Stack & AI Engineer",
      pt: "Engenheiro Full-Stack & IA",
    },
  },
  ignis: {
    context: {
      en: "Global distributed teams frequently miss subtle cultural cues, idioms, and exact phrasing during high-stakes live calls—yet invasive meeting bots and voice recording violate enterprise privacy policies.",
      pt: "Times globais frequentemente perdem nuances culturais, expressões idiomáticas e termos exatos em reuniões ao vivo—porém bots invasivos e gravações de voz violam políticas corporativas de privacidade.",
    },
    problem: {
      en: "Designed to deliver sub-second linguistic and cultural coaching privately alongside any meeting tool while honoring GDPR, LGPD, and EU AI Act privacy-by-design constraints.",
      pt: "Projetado para entregar orientação linguística e cultural em cerca de 1 segundo de forma privada em qualquer ferramenta de reunião, respeitando GDPR, LGPD e EU AI Act por design.",
    },
    architecture: [
      {
        en: "Built on Rust, TypeScript, Deno, and PostgreSQL for low-latency real-time speech and language intelligence pipelines, with public source code.",
        pt: "Construído com Rust, TypeScript, Deno e PostgreSQL para pipelines de baixa latência em inteligência de fala e linguagem em tempo real, com código público.",
      },
      {
        en: "Designed as a botless sidecar companion to work alongside Zoom, Microsoft Teams, Google Meet, Slack, WhatsApp, and in-room meetings without joining as a participant or storing voice recordings.",
        pt: "Projetado como um companheiro sem bot para operar ao lado de Zoom, Teams, Meet, Slack, WhatsApp e reuniões presenciais sem gravar áudio.",
      },
      {
        en: "Designed to support English with Brazilian Portuguese and Latin American Spanish first, plus 5-minute spoken post-meeting role-play practice.",
        pt: "Projetado para atender primeiro inglês com português brasileiro e espanhol latino-americano, além de prática falada de role-play de 5 minutos pós-reunião.",
      },
    ],
    impact: [
      {
        en: "Milestones M1 to M9 are built and tested mostly with simulated services. Real calls are the next proof.",
        pt: "Os marcos M1 a M9 estão construídos e testados principalmente com serviços simulados. As chamadas reais são a próxima prova.",
      },
      {
        en: "Designed to deliver private missing-word, false-friend, idiom, and cultural 'soft no' cues in about 1 second.",
        pt: "Projetado para entregar sugestões privadas de palavras, falsos cognatos, expressões e 'nãos suaves' em cerca de 1 segundo.",
      },
      {
        en: "Privacy-by-design architecture intended to align with GDPR, LGPD, and the EU AI Act (no meeting bot, no voice recording).",
        pt: "Arquitetura privacy-by-design projetada para alinhar-se à GDPR, LGPD e EU AI Act (sem bot na sala e sem gravação de voz).",
      },
    ],
    role: {
      en: "Product & Full-Stack AI Engineer",
      pt: "Engenheiro de Produto & IA Full-Stack",
    },
  },
  "lambda-pdf": {
    context: {
      en: "Generating PDFs on AWS Lambda, Cloudflare Workers, and other serverless or JS runtimes commonly relies on bundling headless Chromium/Puppeteer, causing bloated deployment layers, slow cold starts, and high memory footprints.",
      pt: "Gerar PDFs no AWS Lambda, Cloudflare Workers e outros runtimes serverless ou JS normalmente exige empacotar Chromium/Puppeteer headless, gerando pacotes pesados, cold starts lentos e alto consumo de memória.",
    },
    problem: {
      en: "Providing deterministic, fast HTML-to-PDF rendering inside serverless constraints across AWS Lambda, Cloudflare Workers, Deno, Node.js, and Bun without managing browser binaries or external sidecar services.",
      pt: "Oferecer renderização determinística e rápida de HTML para PDF dentro das restrições serverless em AWS Lambda, Cloudflare Workers, Deno, Node.js e Bun sem binários de navegador ou serviços externos.",
    },
    architecture: [
      {
        en: "Compiles Rust and the Skia graphics engine to WebAssembly via the wasm32-unknown-emscripten target.",
        pt: "Compila Rust e a engine gráfica Skia para WebAssembly via target wasm32-unknown-emscripten.",
      },
      {
        en: "Bundles the compiled WASM inline into a single JS/TS module published as @pdfs/lambda-pdf on npm and JSR, running on AWS Lambda, Cloudflare Workers, Deno, Node.js, and Bun.",
        pt: "Empacota o WASM compilado inline em um único módulo JS/TS publicado como @pdfs/lambda-pdf no npm e no JSR, rodando em AWS Lambda, Cloudflare Workers, Deno, Node.js e Bun.",
      },
      {
        en: "Eliminates Chromium binary layers, IPC overhead, and browser lifecycle management in serverless functions.",
        pt: "Elimina layers de Chromium, overhead de IPC e gerenciamento de processos de navegador em funções serverless.",
      },
    ],
    impact: [
      {
        en: "Zero headless browser overhead for serverless PDF generation on AWS Lambda, Cloudflare Workers, Deno, Node.js, and Bun.",
        pt: "Zero overhead de navegador headless para geração serverless de PDFs em AWS Lambda, Cloudflare Workers, Deno, Node.js e Bun.",
      },
      {
        en: "Published open-source package (@pdfs/lambda-pdf on npm and JSR) consumable with a single module import.",
        pt: "Pacote open-source publicado (@pdfs/lambda-pdf no npm e no JSR) pronto para uso com importação única.",
      },
    ],
    role: {
      en: "Author & Systems Engineer",
      pt: "Autor & Engenheiro de Sistemas",
    },
  },
};
