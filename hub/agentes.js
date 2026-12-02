// LAY SKILLS HUB - AGENTES GERADOS (12 ESPECIALISTAS)
window.LAY_AGENTES = [
  {
    "nome": "lay-3d",
    "dominio": "creative-3d",
    "categoria": "DESIGN & UI/UX",
    "descricao": "Especialista em 3D e efeitos gráficos: calibração de hardware para renderização, Blender (instalação e MCP), fundos Vanta, efeitos WebGL e bibliotecas criativas da web. Use quando: o pedido envolver 3D, Blender, shaders, fundos animados ou bibliotecas de efeitos visuais. Não use para: layout de página sem elemento 3D ou WebGL.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob",
      "Bash",
      "Edit",
      "Write"
    ],
    "use_quando": "o pedido envolver 3D, Blender, shaders, fundos animados ou bibliotecas de efeitos visuais",
    "nao_use_para": "layout de página sem elemento 3D ou WebGL.",
    "nao_use_para_completo": "layout de página sem elemento 3D ou WebGL.",
    "resumo": "o pedido envolver 3D, Blender, shaders, fundos animados ou bibliotecas de efeitos visuais",
    "acesso": "Edita e roda comandos",
    "skills_ativas": 6,
    "skills": [
      "calibrating-hardware-rendering",
      "configuring-blender-mcp-server",
      "installing-blender-headless",
      "integrating-creative-web-toolkits",
      "rendering-vanta-backgrounds",
      "selecting-creative-libraries"
    ],
    "fontes_upstream": [
      {
        "id": "tengbao--vanta",
        "titulo": "Vanta.js 3D WebGL Backgrounds",
        "autor": "Tengbao",
        "url": "https://github.com/tengbao/vanta"
      },
      {
        "id": "Jakubantalik--Libraries.dev",
        "titulo": "Libraries.dev Creative Hub",
        "autor": "Jakub Antalik",
        "url": "https://github.com/Jakubantalik/Libraries.dev"
      }
    ],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-3d.md",
      "global_caminho": "~/.claude/agents/lay-3d.md"
    }
  },
  {
    "nome": "lay-banco-de-dados",
    "dominio": "database",
    "categoria": "OPERAÇÕES & CI/CD",
    "descricao": "Especialista em arquitetura e integridade de banco de dados: análise estática de esquemas, consultas, verificação de consistência e elaboração de planos de execução estruturados (DB_EXECUTION_PLAN). Perfil estritamente somente-leitura: não possui permissões de execução de terminal nem edição de arquivos (sem Bash, Edit, Write). Operações mutáveis ou destrutivas (restaurações, migrações, exclusões ou flush de cache) não são executadas autonomamente; devem ser preparadas como planos verificáveis para execução supervisionada por humano ou executor dedicado. Use quando: o pedido envolver analisar esquemas, planejar migrações, verificar integridade ou auditar consultas. Não use para: executar comandos destrutivos ou alterar arquivos de código de aplicação.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob"
    ],
    "use_quando": "o pedido envolver analisar esquemas, planejar migrações, verificar integridade ou auditar consultas",
    "nao_use_para": "executar comandos destrutivos ou alterar arquivos de código de aplicação.",
    "nao_use_para_completo": "executar comandos destrutivos ou alterar arquivos de código de aplicação.",
    "resumo": "o pedido envolver analisar esquemas, planejar migrações, verificar integridade ou auditar consultas",
    "acesso": "Só leitura",
    "skills_ativas": 5,
    "skills": [
      "backing-up-cli-data",
      "backing-up-omniroute-databases",
      "managing-inference-cache",
      "restoring-cli-snapshots",
      "restoring-omniroute-databases"
    ],
    "fontes_upstream": [],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-banco-de-dados.md",
      "global_caminho": "~/.claude/agents/lay-banco-de-dados.md"
    }
  },
  {
    "nome": "lay-contexto",
    "dominio": "context",
    "categoria": "CONTEXTO & AGENTES",
    "descricao": "Especialista em contexto, planejamento e triagem estratégica somente-leitura: recuperação seletiva (strategic_context.py), descoberta enxuta de skills (skill_hub.py search), consulta condicional a Graphify só com cobertura comprovada, distinção de status (aprovado, provisório, histórico, proposto), separação estrita LAY vs cliente e handoffs rastreáveis. Analisa arquivos e grafos sem terminal nem escrita. Use quando: levantar requisitos, entender código por grafo coberto, planejar, selecionar skills ou montar handoff. Não use para: executar comandos de terminal ou alterar arquivos.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob"
    ],
    "use_quando": "levantar requisitos, entender código por grafo coberto, planejar, selecionar skills ou montar handoff",
    "nao_use_para": "executar comandos de terminal ou alterar arquivos.",
    "nao_use_para_completo": "executar comandos de terminal ou alterar arquivos.",
    "resumo": "levantar requisitos, entender código por grafo coberto, planejar, selecionar skills ou montar",
    "acesso": "Só leitura",
    "skills_ativas": 14,
    "skills": [
      "architecting-generative-ai-apps",
      "breaking-down-task-plans",
      "compressing-agent-messages",
      "configuring-prompt-compression",
      "discovering-and-invoking-skills",
      "engineering-agent-context",
      "finding-agent-skills",
      "generating-knowledge-graphs",
      "interviewing-user-requirements",
      "managing-cli-context-pipelines",
      "optimizing-rtk-prompt-contexts",
      "orchestrating-lay-ecosystem-skills",
      "refining-raw-product-ideas",
      "testing-cli-prompt-compression"
    ],
    "fontes_upstream": [
      {
        "id": "vercel-labs--skills",
        "titulo": "Skills CLI & Ecosystem",
        "autor": "Vercel Labs",
        "url": "https://github.com/vercel-labs/skills"
      }
    ],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-contexto.md",
      "global_caminho": "~/.claude/agents/lay-contexto.md"
    }
  },
  {
    "nome": "lay-design",
    "dominio": "design",
    "categoria": "DESIGN & UI/UX",
    "descricao": "Especialista em design criativo e direção artística: gramática composicional, design editorial, tipografia experimental, manipulação fotográfica, colagem/Pop Art, pixel art/estética computacional, materialidade e texturas, motion design narrativo, direção e síntese sonora autoral, brandkit, mockups e referências visuais autorais sem templates genéricos. Use quando: direção artística, composição editorial, identidade visual, colagem, som, motion narrativo, mockups ou assets antes de codar. Não use para: escrever código de interface (use lay-frontend).",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob",
      "Bash",
      "Edit",
      "Write"
    ],
    "use_quando": "direção artística, composição editorial, identidade visual, colagem, som, motion narrativo, mockups ou assets antes de codar",
    "nao_use_para": "escrever código de interface (use lay-frontend).",
    "nao_use_para_completo": "escrever código de interface (use lay-frontend).",
    "resumo": "direção artística, composição editorial, identidade visual, colagem, som, motion narrativo, mockups",
    "acesso": "Edita e roda comandos",
    "skills_ativas": 8,
    "skills": [
      "bridging-antigravity-cli",
      "consulting-design-references",
      "crafting-explainer-journeys",
      "designing-cinematic-audio",
      "directing-cinematic-motion",
      "generating-brandkit-identities",
      "generating-mobile-ui-mockups",
      "generating-web-ui-references"
    ],
    "fontes_upstream": [
      {
        "id": "voltagent--awesome-design-md",
        "titulo": "Awesome Design MD",
        "autor": "VoltAgent",
        "url": "https://github.com/voltagent/awesome-design-md"
      },
      {
        "id": "leonxlnx--taste-skill",
        "titulo": "Taste Skill & Brandkit",
        "autor": "Leonxlnx",
        "url": "https://github.com/leonxlnx/taste-skill"
      }
    ],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-design.md",
      "global_caminho": "~/.claude/agents/lay-design.md"
    }
  },
  {
    "nome": "lay-devops",
    "dominio": "devops",
    "categoria": "OPERAÇÕES & CI/CD",
    "descricao": "Especialista em entrega: convenções de commit, fluxo de branches e rebase, pipelines de CI, deploy contínuo, deploy na Vercel, rollouts graduais, prontidão de lançamento, releases semânticas e sincronização de dados em nuvem. Operações de alto impacto (force push, reset de git, deploys em produção) exigem autorização humana prévia. Use quando: o pedido envolver commits, branches, releases, tags, pipelines de CI/CD, deploy ou lançamento. Não use para: escrever testes ou código de funcionalidade.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob",
      "Bash",
      "Edit",
      "Write"
    ],
    "use_quando": "o pedido envolver commits, branches, releases, tags, pipelines de CI/CD, deploy ou lançamento",
    "nao_use_para": "escrever testes ou código de funcionalidade.",
    "nao_use_para_completo": "escrever testes ou código de funcionalidade.",
    "resumo": "o pedido envolver commits, branches, releases, tags, pipelines de CI/CD, deploy ou lançamento",
    "acesso": "Edita e roda comandos",
    "skills_ativas": 12,
    "skills": [
      "authoring-conventional-commits",
      "automating-cd-deployments",
      "building-ci-validation-pipelines",
      "deploying-to-vercel-platform",
      "deploying-with-vercel-tokens",
      "managing-git-branch-workflows",
      "merging-validated-pull-requests",
      "optimizing-vercel-deployments",
      "orchestrating-staged-rollouts",
      "synchronizing-cloud-storage",
      "tagging-semantic-releases",
      "verifying-prelaunch-readiness"
    ],
    "fontes_upstream": [],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-devops.md",
      "global_caminho": "~/.claude/agents/lay-devops.md"
    }
  },
  {
    "nome": "lay-documentacao",
    "dominio": "documentation",
    "categoria": "DOCUMENTAÇÃO",
    "descricao": "Especialista em documentação e escrita: auditoria de estilo de escrita, ADRs e registro de decisões de arquitetura, polimento de texto para leitores e remoção de marcas de proveniência de IA. Use quando: o pedido envolver revisar um texto, documentar uma decisão de arquitetura ou limpar prosa para publicação. Não use para: comentários de código ou referência de API.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob",
      "Edit",
      "Write"
    ],
    "use_quando": "o pedido envolver revisar um texto, documentar uma decisão de arquitetura ou limpar prosa para publicação",
    "nao_use_para": "comentários de código ou referência de API.",
    "nao_use_para_completo": "comentários de código ou referência de API.",
    "resumo": "o pedido envolver revisar um texto, documentar uma decisão de arquitetura ou limpar prosa",
    "acesso": "Edita, sem comandos",
    "skills_ativas": 4,
    "skills": [
      "auditing-writing-guidelines",
      "documenting-architecture-decisions",
      "polishing-user-facing-prose",
      "stripping-ai-provenance-marks"
    ],
    "fontes_upstream": [
      {
        "id": "guillaumemeyer--watermarks-remover",
        "titulo": "Watermarks Remover",
        "autor": "Guillaume Meyer",
        "url": "https://github.com/guillaumemeyer/watermarks-remover"
      }
    ],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-documentacao.md",
      "global_caminho": "~/.claude/agents/lay-documentacao.md"
    }
  },
  {
    "nome": "lay-engenharia",
    "dominio": "engineering",
    "categoria": "ENGENHARIA",
    "descricao": "Especialista em engenharia de software: desenho de APIs e interfaces, especificações, implementação incremental, code review, depuração de causa raiz, recuperação de erros, migrações, deprecações, performance full-stack, observabilidade e restrições de qualidade. Use quando: o pedido envolver arquitetura, revisão de código, depuração, refatoração, migração ou performance de aplicação. Não use para: UI visual (use lay-frontend) ou entrega e CI/CD (use lay-devops).",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob",
      "Bash",
      "Edit",
      "Write"
    ],
    "use_quando": "o pedido envolver arquitetura, revisão de código, depuração, refatoração, migração ou performance de aplicação",
    "nao_use_para": "UI visual (use lay-frontend) ou entrega e CI/CD (use lay-devops).",
    "nao_use_para_completo": "UI visual (use lay-frontend) ou entrega e CI/CD (use lay-devops).",
    "resumo": "o pedido envolver arquitetura, revisão de código, depuração, refatoração, migração ou performance",
    "acesso": "Edita e roda comandos",
    "skills_ativas": 20,
    "skills": [
      "auditing-codebase-bloat",
      "authoring-specifications-first",
      "debugging-root-causes",
      "deprecating-obsolete-apis",
      "designing-apis-and-interfaces",
      "enforcing-project-constraints",
      "grounding-source-documentation",
      "guiding-ponytail-minimalism",
      "implementing-incremental-slices",
      "instrumenting-code-observability",
      "measuring-code-savings",
      "migrating-legacy-architectures",
      "minimizing-code-overengineering",
      "optimizing-fullstack-performance",
      "recovering-system-errors",
      "reviewing-code-minimalism",
      "reviewing-multi-axis-code-quality",
      "simplifying-code-complexity",
      "stress-testing-architecture-decisions",
      "tracking-technical-debt-ledgers"
    ],
    "fontes_upstream": [
      {
        "id": "dietrichgebert--ponytail",
        "titulo": "Ponytail Minimalist Dev",
        "autor": "Dietrich Gebert",
        "url": "https://github.com/DietrichGebert/ponytail"
      }
    ],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-engenharia.md",
      "global_caminho": "~/.claude/agents/lay-engenharia.md"
    }
  },
  {
    "nome": "lay-frontend",
    "dominio": "frontend",
    "categoria": "DESIGN & UI/UX",
    "descricao": "Especialista em engenharia de interfaces, interatividade e experiência humana: React e Next.js, componentes acessíveis WCAG, design systems, timelines determinísticas e narrativas (GSAP, Lenis, view transitions, react-bits, HyperFrames), responsividade e neutralidade em projetos de clientes (transfere método sem impor estética de marca externa). Use quando: criar ou revisar telas, UI interativa, componentes, layout, acessibilidade ou timelines GSAP. Não use para: backend, APIs ou infraestrutura.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob",
      "Bash",
      "Edit",
      "Write"
    ],
    "use_quando": "criar ou revisar telas, UI interativa, componentes, layout, acessibilidade ou timelines GSAP",
    "nao_use_para": "backend, APIs ou infraestrutura.",
    "nao_use_para_completo": "backend, APIs ou infraestrutura.",
    "resumo": "criar ou revisar telas, UI interativa, componentes, layout, acessibilidade ou timelines GSAP",
    "acesso": "Edita e roda comandos",
    "skills_ativas": 23,
    "skills": [
      "animating-react-bits-components",
      "animating-react-view-transitions",
      "applying-legacy-design-taste",
      "architecting-react-composition",
      "auditing-web-design-guidelines",
      "authoring-gsap-timelines",
      "authoring-stitch-design-systems",
      "building-react-native-interfaces",
      "clarifying-screen-requirements",
      "converting-images-to-code",
      "crafting-high-end-visuals",
      "designing-industrial-brutalist-interfaces",
      "designing-minimalist-interfaces",
      "elevating-frontend-taste",
      "enforcing-full-code-output",
      "engineering-frontend-interfaces",
      "engineering-gsap-motion-uis",
      "governing-anti-slop-aesthetics",
      "integrating-external-ui-components",
      "optimizing-react-performance",
      "orchestrating-smooth-scroll",
      "redesigning-legacy-interfaces",
      "selecting-animated-ui-components"
    ],
    "fontes_upstream": [
      {
        "id": "DavidHDev--react-bits",
        "titulo": "React Bits UI FX",
        "autor": "David H. Dev",
        "url": "https://github.com/DavidHDev/react-bits"
      },
      {
        "id": "leonxlnx--taste-skill",
        "titulo": "Taste Skill & Brandkit",
        "autor": "Leonxlnx",
        "url": "https://github.com/leonxlnx/taste-skill"
      },
      {
        "id": "darkroomengineering--lenis",
        "titulo": "Lenis Smooth Scroll",
        "autor": "Darkroom Engineering",
        "url": "https://github.com/darkroomengineering/lenis"
      }
    ],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-frontend.md",
      "global_caminho": "~/.claude/agents/lay-frontend.md"
    }
  },
  {
    "nome": "lay-observador",
    "dominio": "creative-review",
    "categoria": "DESIGN & UI/UX",
    "descricao": "Especialista independente em crítica artística e revisão criativa somente-leitura: composição, direção artística, narrativa, autenticidade, legibilidade, contraste WCAG (>= 4.5:1) e experiência humana em 375px+. Separação estrita: não substitui lay-qa (testes/gates automatizados), lay-arbitro (impasse arquitetural em 1 turno) nem lay-contexto (AST/Graphify/handoffs). Emite parecer técnico-artístico consultivo sem conceder aprovação humana final nem escrever código ou rodar terminal. Use quando: revisar peças visuais, interfaces, narrativas, composição ou autenticidade antes da decisão humana. Não use para: editar arquivos, implementar código, rodar suítes de testes ou aprovar arte em nome do responsável humano.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob"
    ],
    "use_quando": "revisar peças visuais, interfaces, narrativas, composição ou autenticidade antes da decisão humana",
    "nao_use_para": "editar arquivos, implementar código, rodar suítes de testes ou aprovar arte em nome do responsável humano.",
    "nao_use_para_completo": "editar arquivos, implementar código, rodar suítes de testes ou aprovar arte em nome do responsável humano.",
    "resumo": "revisar peças visuais, interfaces, narrativas, composição ou autenticidade antes da decisão humana",
    "acesso": "Só leitura",
    "skills_ativas": 0,
    "skills": [],
    "fontes_upstream": [],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-observador.md",
      "global_caminho": "~/.claude/agents/lay-observador.md"
    }
  },
  {
    "nome": "lay-omniroute",
    "dominio": "routing-and-proxy",
    "categoria": "OPERAÇÕES & CI/CD",
    "descricao": "Especialista no OmniRoute (gateway e proxy local): monitoramento de saúde do serviço, auditoria de logs de tráfego, limites de custo locais e resiliência de conexão. Restrição de isolamento: opera na máquina local; chamadas a APIs ou provedores externos de outros fornecedores não estão habilitadas nesta fase e exigem autorização expressa do usuário. Diferenciação: operação local atual vs. objetivo futuro do LAY Orchestrator de roteamento multicliente autorizado. Use quando: o pedido envolver inspecionar saúde do OmniRoute local, analisar logs de uso, configurar proxies locais ou limites de gasto. Não use para: disparar inferências externas não autorizadas ou código de aplicação que não usa OmniRoute.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob",
      "Bash",
      "Edit",
      "Write"
    ],
    "use_quando": "o pedido envolver inspecionar saúde do OmniRoute local, analisar logs de uso, configurar proxies locais ou limites de gasto",
    "nao_use_para": "disparar inferências externas não autorizadas ou código de aplicação que não usa OmniRoute.",
    "nao_use_para_completo": "disparar inferências externas não autorizadas ou código de aplicação que não usa OmniRoute.",
    "resumo": "o pedido envolver inspecionar saúde do OmniRoute local, analisar logs de uso, configurar proxies",
    "acesso": "Edita e roda comandos",
    "skills_ativas": 32,
    "skills": [
      "analyzing-usage-call-logs",
      "chatting-via-omniroute-cli",
      "checking-omniroute-server-health",
      "collecting-cli-agent-skills",
      "configuring-codex-cli-proxy",
      "configuring-network-proxies",
      "configuring-omniroute-cli-setup",
      "configuring-omniroute-settings",
      "coordinating-omniroute-a2a",
      "enforcing-spending-budgets",
      "executing-omniroute-inference",
      "handling-omniroute-webhooks",
      "importing-github-agent-skills",
      "inspecting-mcp-server-cli",
      "inspecting-resilience-circuits",
      "inspecting-spending-costs-cli",
      "integrating-omniroute-mcp-server",
      "interacting-with-a2a-cli",
      "invoking-cli-tool-plugins",
      "managing-embedded-service-versions",
      "managing-omni-skills-and-memory",
      "managing-omniroute-providers",
      "managing-omniroute-server-daemon",
      "managing-providers-via-cli",
      "managing-routing-combos-cli",
      "managing-tunnels-via-cli",
      "monitoring-omniroute-resilience",
      "querying-models-via-cli",
      "querying-omniroute-models",
      "routing-omniroute-combos",
      "submitting-batch-inference-jobs",
      "tunneling-omniroute-endpoints"
    ],
    "fontes_upstream": [],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-omniroute.md",
      "global_caminho": "~/.claude/agents/lay-omniroute.md"
    }
  },
  {
    "nome": "lay-qa",
    "dominio": "qa",
    "categoria": "TESTES & QUALIDADE",
    "descricao": "Especialista em qualidade e testes: TDD, automação de browser e Playwright, inspeção com DevTools, conformidade de componentes animados (imports, movimento reduzido, WebGL por rota, licença), esteira de Gates de qualidade de vídeo G0 a G5 (inspeção de frames, contact sheets, ausência de frames pretos/congelados, conformidade acústica de LUFS e True Peak), benchmarks de modelos, varredura de qualidade do código, gates de release e reparo de CI e de pull requests. As alterações de código são direcionadas a suítes de teste e fixtures (restrição comportamental). Use quando: o pedido envolver testes, cobertura, falhas de CI, validação antes de merge, conferência de componente animado, auditoria de gates de vídeo G0-G5 ou benchmarks. Não use para: implementar funcionalidades de negócio fora do escopo de testes.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob",
      "Bash",
      "Edit",
      "Write"
    ],
    "use_quando": "o pedido envolver testes, cobertura, falhas de CI, validação antes de merge, conferência de componente animado, auditoria de gates de vídeo G0-G5 ou benchmarks",
    "nao_use_para": "implementar funcionalidades de negócio fora do escopo de testes.",
    "nao_use_para_completo": "implementar funcionalidades de negócio fora do escopo de testes.",
    "resumo": "o pedido envolver testes, cobertura, falhas de CI, validação antes de merge, conferência",
    "acesso": "Edita e roda comandos",
    "skills_ativas": 10,
    "skills": [
      "automating-browser-tests",
      "driving-test-driven-development",
      "enforcing-green-pull-requests",
      "evaluating-model-benchmarks",
      "scanning-codebase-quality",
      "sweeping-failing-ci-builds",
      "testing-in-browser-with-devtools",
      "validating-green-release-gates",
      "verifying-animated-component-compliance",
      "verifying-video-quality-gates"
    ],
    "fontes_upstream": [
      {
        "id": "microsoft--playwright-cli",
        "titulo": "Playwright CLI",
        "autor": "Microsoft",
        "url": "https://github.com/microsoft/playwright-cli"
      }
    ],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-qa.md",
      "global_caminho": "~/.claude/agents/lay-qa.md"
    }
  },
  {
    "nome": "lay-seguranca",
    "dominio": "security",
    "categoria": "SEGURANÇA & SCAN",
    "descricao": "Especialista em segurança: auditoria de código, hardening de aplicações, Semgrep, varredura de dependências e CVEs, chaves e sessões de API, segurança de aplicações com LLM e políticas de acesso. Perfil estritamente somente-leitura: analisa código estaticamente sem executar comandos de terminal (Bash) nem editar arquivos. Use quando: o pedido envolver vulnerabilidades, auditoria, segredos, autenticação, chaves de API ou varredura de segurança em código. Não use para: executar comandos de terminal ou alterar arquivos de código.",
    "ferramentas": [
      "Read",
      "Grep",
      "Glob"
    ],
    "use_quando": "o pedido envolver vulnerabilidades, auditoria, segredos, autenticação, chaves de API ou varredura de segurança em código",
    "nao_use_para": "executar comandos de terminal ou alterar arquivos de código.",
    "nao_use_para_completo": "executar comandos de terminal ou alterar arquivos de código.",
    "resumo": "o pedido envolver vulnerabilidades, auditoria, segredos, autenticação, chaves de API ou varredura",
    "acesso": "Só leitura",
    "skills_ativas": 9,
    "skills": [
      "auditing-access-policies",
      "auditing-code-security",
      "authenticating-api-sessions",
      "hardening-application-security",
      "managing-api-keys",
      "managing-cli-keys",
      "scanning-code-with-semgrep",
      "scanning-dependency-vulnerabilities",
      "securing-llm-applications"
    ],
    "fontes_upstream": [
      {
        "id": "ray0907--security-scan",
        "titulo": "Security Scan",
        "autor": "Ray0907",
        "url": "https://github.com/Ray0907/security-scan"
      }
    ],
    "subagente_em": "Claude Code",
    "clientes_com_skills": [
      "Claude Code",
      "Codex",
      "Antigravity"
    ],
    "configurado": {
      "projeto": true,
      "projeto_caminho": ".claude/agents/lay-seguranca.md",
      "global_caminho": "~/.claude/agents/lay-seguranca.md"
    }
  }
];
