/**
 * O único arquivo que você edita para manter o site. Os componentes leem tudo
 * daqui; nenhum texto ou dado pessoal fica espalhado no código.
 *
 * Os projetos vêm da API do GitHub em tempo de build; aqui você só escolhe
 * quais destacar (com uma descrição sua mais rica) e quais entram no índice.
 */

export interface RepoNaVitrine {
  /** Nome exato do repositório no GitHub. */
  repo: string;
  /** Nome de exibição, com acento e espaço. Sem ele, o nome do repo vira título. */
  titulo?: string;
  /** Sua descrição, mais rica que a do GitHub. Opcional: sem ela, usa a do repo. */
  descricao?: string;
  /** Selo curto ao lado do título, como "em andamento". */
  status?: string;
}

export interface ProjetoPrivado {
  nome: string;
  descricao: string;
  /** Tecnologias, já que não há endpoint de linguagens para consultar. */
  stack: string[];
  /**
   * cliente: trabalho entregue para alguém, código do cliente.
   * pessoal: projeto meu cujo código ainda não está publicado.
   */
  origem: 'cliente' | 'pessoal';
  status?: string;
  /** Link para a aplicação no ar, se fizer sentido divulgar. */
  demo?: string;
}

export interface ProjetoDeTrabalho {
  nome: string;
  tipo: string;
  periodo: string;
  itens: string[];
  stack?: string[];
}

export interface Experiencia {
  empresa: string;
  cargo: string;
  periodo: string;
  resumo: string;
  projetos?: ProjetoDeTrabalho[];
}

export interface Numero {
  valor: string;
  rotulo: string;
}

export interface Formacao {
  titulo: string;
  instituicao: string;
  ano: string;
  link?: string;
}

export interface Portfolio {
  usuarioGitHub: string;
  perfil: {
    nome: string;
    nomeCompleto: string;
    titulo: string;
    /** A frase grande do topo. */
    chamada: string;
    bio: string[];
    /** Nota na margem do "Sobre". */
    notaDeMargem: string;
    localizacao: string;
    foto: string;
    agora: { rotulo: string; valor: string }[];
  };
  links: {
    github: string;
    linkedin: string;
    instagram: string;
    email: string;
    cv: string;
  };
  numeros: Numero[];
  experiencia: Experiencia[];
  /** Sobem para o topo com a descrição completa. A ordem aqui é a ordem exibida. */
  destaques: RepoNaVitrine[];
  /**
   * Allowlist do índice: só estes repositórios aparecem (mais os destaques).
   * Mantém os exercícios de curso fora — um projeto novo só aparece quando
   * você o adiciona aqui.
   */
  indice: RepoNaVitrine[];
  /** Projetos sem repositório público. Entram junto com os do GitHub. */
  projetosPrivados: ProjetoPrivado[];
  habilidades: Record<string, string[]>;
  formacao: Formacao[];
  idiomas: string[];
}

export const portfolio: Portfolio = {
  usuarioGitHub: 'FelipP3reira',

  perfil: {
    nome: 'Felipe Pereira',
    nomeCompleto: 'Felipe Gonçalves Pereira',
    titulo:
      'Desenvolvedor Full Stack com foco em backend — PHP/Laravel, Node.js, TypeScript, Python e C#/.NET.',
    chamada:
      'Escrevo o lado do sistema que ninguém vê: a fila que não perde job, a prova que não abre duas vezes, o saldo que fecha com o extrato.',
    bio: [
      'Sou desenvolvedor de sistemas na EnterScience desde julho de 2025. Lá passei por quatro projetos comerciais, do backend e da modelagem de dados às integrações e ao front, sempre com código em produção. O maior deles é a OnTest, um SaaS de avaliações escolares onde abri cerca de 117 pull requests entre abril e novembro de 2026: geração de questões com IA em fila, sessão única de prova com lock no Redis, PDFs em lote com Puppeteer, a migração de Laravel 11 para 13 e de Passport para Sanctum.',
      'No dia a dia uso PHP/Laravel, Node/TypeScript, Python e C#/.NET, com SQL Server e PostgreSQL no banco e React/Next.js quando o trabalho chega no front. Fora do expediente, escrevo projetos que atacam um problema de cada vez — concorrência, idempotência, filas, cache, autenticação — e deixo as decisões registradas no README de cada um.',
      'Termino Análise e Desenvolvimento de Sistemas no IFSP em dezembro de 2026.',
    ],
    notaDeMargem:
      'Antes do código, fui assistente financeiro: conciliação, controle de contas, planilha que precisa bater. Daí o gosto por ledger imutável e por saldo que se prova.',
    localizacao: 'Barretos, SP · aberto a remoto',
    foto: '/foto.jpg',
    agora: [
      { rotulo: 'Trabalho', valor: 'EnterScience — OnTest' },
      { rotulo: 'Estudo', valor: 'Certificação AWS' },
      { rotulo: 'Formação', valor: 'ADS no IFSP, dez/2026' },
    ],
  },

  links: {
    github: 'https://github.com/FelipP3reira',
    linkedin: 'https://www.linkedin.com/in/felipe-pereira03',
    instagram: 'https://www.instagram.com/felipepg_/',
    email: 'felipegopereira01@gmail.com',
    cv: '/cv.pdf',
  },

  numeros: [
    { valor: '117', rotulo: 'pull requests na OnTest, abr–nov/2026' },
    { valor: '4', rotulo: 'projetos comerciais na EnterScience' },
    { valor: '2', rotulo: 'sistemas meus em produção para clientes' },
    { valor: '~100', rotulo: 'usuários nesses sistemas' },
  ],

  experiencia: [
    {
      empresa: 'EnterScience',
      cargo: 'Desenvolvedor de Sistemas',
      periodo: '07/2025 — atual',
      resumo:
        'Software sob demanda para clientes. Backend, frontend, integrações, modelagem de dados e manutenção de aplicações em produção, com Git/GitHub, Docker, CI/CD e Scrum.',
      projetos: [
        {
          nome: 'OnTest',
          tipo: 'SaaS de avaliações escolares',
          periodo: '04/2026 — atual',
          itens: [
            'Cerca de 117 PRs entre a API Laravel, duas aplicações React e o microsserviço de e-mail; a maior parte integrada ao código principal.',
            'Geração de questões com IA (OpenAI e Maritaca/Sabiá) a partir de prompt ou PDF/TXT, rodando em fila, com revisão humana, justificativa e classificação automática.',
            'Regras da prova online: sessão única por tentativa com lock distribuído no Redis, ordem de questões e alternativas decidida pelo servidor, conclusão e questões reportadas.',
            'Provas e folhas de resposta em PDF, em lote, com Puppeteer; integração com o microsserviço de e-mail, ativação de conta e troca de senha temporária.',
            'Upgrade de Laravel 11 para 13 e migração de Passport para Sanctum, com Policies e padronização de FormRequests, rotas, services e controllers.',
            'Testes com Pest e Vitest; correções de segurança contra enumeração de usuários, rate limiting, reset de senha e APP_DEBUG desligado em produção.',
          ],
          stack: ['Laravel 13', 'React', 'TypeScript', 'Redis', 'Puppeteer', 'Pest', 'Vitest'],
        },
        {
          nome: 'Thermas dos Laranjais',
          tipo: 'Aplicativo para visitantes',
          periodo: '11/2025 — 03/2026',
          itens: [
            'Criação, atualização, listagem e restauração no módulo de produtos e atrações, com testes automatizados.',
            'Exclusão de conta por token com expiração, e uma rotina diária de check-out automático que substituiu o encerramento manual das visitas abertas.',
            'Endpoints de contadores para o painel administrativo e ajustes no gerenciamento de usuários.',
          ],
          stack: ['Laravel 12', 'PHP'],
        },
        {
          nome: 'iGoob',
          tipo: 'Catálogo e delivery multi-loja',
          periodo: '12/2025 — 01/2026',
          itens: [
            'Cerca de 50 funcionalidades e alterações somadas, no front e no back de uma plataforma em produção.',
            'CRUDs de catálogos, categorias e produtos, status de lojas e validação de produtos por EAN.',
          ],
          stack: ['Next.js', 'React', 'TypeScript', 'TanStack Query', 'Zod', 'Laravel'],
        },
      ],
    },
    {
      empresa: 'Bitelli Consultoria',
      cargo: 'Assistente Financeiro',
      periodo: '03/2025 — 07/2025',
      resumo: 'Conciliação, controle de contas e organização de dados financeiros.',
    },
  ],

  destaques: [
    {
      repo: 'Plataforma_Bancaria',
      titulo: 'Plataforma Bancária',
      descricao:
        'Fatia de core banking em C# e .NET 10, com interface web própria: contas, extrato, transferência, bloqueio e empréstimo. O saldo não é um campo que se atualiza — cada movimentação é um lançamento imutável no ledger, e uma rota reconcilia os dois e acusa divergência na hora. Duas transferências simultâneas sacando da mesma conta no limite do saldo: só uma passa, garantido por trava pessimista e provado por teste que dispara as duas ao mesmo tempo contra um SQL Server de verdade. O extrato pagina por cursor, nunca por OFFSET, e toda operação financeira exige chave de idempotência.',
    },
    {
      repo: 'Core_Credito',
      titulo: 'Core de Crédito',
      descricao:
        'Motor de análise e concessão de crédito em .NET 10. A proposta atravessa uma máquina de estados que não aceita atalho, e cada decisão sai com um laudo dizendo regra a regra por que aprovou ou negou. O CPF fica cifrado em repouso, com busca por hash. Integrado à Plataforma Bancária, o valor aprovado cai no extrato e cada parcela sai dele — e como não existe transação cobrindo dois serviços, a chave de idempotência é derivada do contrato: repetir um desembolso interrompido nunca credita duas vezes.',
    },
    {
      repo: 'Peaple_flow',
      titulo: 'PeopleFlow',
      descricao:
        'Aplicação desktop em Java Swing para gerenciar projetos, prioridades e acessos de uma equipe. Cada projeto ganha um código sequencial (PF-0001), contratante, responsável, horas previstas e prazo, e anda por um fluxo de status — backlog, planejamento, em andamento, revisão e concluído. A lista se ordena sozinha por prioridade, depois por prazo e por nome, e a busca filtra por termo, status, responsável e contratante. Login e cadastro com três perfis (administrador, gestor e colaborador), usuário inativo barrado no login e regras validadas na camada de serviço, como prazo que não pode ser anterior ao início. As regras são cobertas por 57 testes JUnit, e o esquema SQL já está pronto para trocar a persistência em memória por MySQL.',
    },
    {
      repo: 'aigov',
      descricao:
        'Scorecard heurístico de governança para código escrito com assistentes de IA. Lê um repositório e verifica se o uso de IA está declarado e revisado: política de uso, proveniência (manifesto, marcadores no cabeçalho e trailers de commit), revisão humana, higiene de segredos e dados pessoais, testes e CI. São 13 heurísticas com peso documentado, relatório HTML autocontido e JSON para guardar como evidência, e um gate que derruba o build abaixo da nota mínima. Python só com a biblioteca padrão. Deixa claro o que não é: não detecta autoria de IA e não é certificação.',
    },
    {
      repo: 'pirate-battle',
      titulo: 'Pirate Battle',
      descricao:
        'Jogo de batalha naval top-down para o navegador, feito como desafio técnico. React com TypeScript estrito e PixiJS no render; ranking e histórico de partidas vêm de APIs REST simuladas com MSW e consumidas com Axios e TanStack Query. Controles de teclado e toque com múltiplos ponteiros, balanceamento todo em configuração, e Playwright cobrindo fluxos ponta a ponta e regressão visual, com evidência de profiling no repositório.',
    },
    {
      repo: 'Monitoramento_APIs',
      titulo: 'Monitoramento de APIs',
      descricao:
        'Monitor de uptime e latência de APIs, com checks agendados, detecção de incidente e alertas sem spam. O agendador distribui os checks entre vários workers com FOR UPDATE SKIP LOCKED, sem fila e sem Redis. A guarda de SSRF barra as faixas privadas e também os disfarces — loopback mapeado em IPv6, 6to4 e NAT64 — porque um monitor que busca URL do usuário é, por construção, um proxy para a rede interna.',
    },
    {
      repo: 'Gateway_Pagamentos',
      titulo: 'Gateway de Pagamentos',
      descricao:
        'Gateway de pagamentos (sandbox) que abstrai provedores — Stripe, um provider fake e PIX — atrás de uma interface comum. Máquina de estados com transições explícitas, webhooks com assinatura verificada e idempotência à prova de cobrança dupla. O PIX gera o QR/copia-e-cola (BR Code EMV + CRC16) de verdade.',
    },
    {
      repo: 'Skill',
      titulo: 'Skill de avaliação de LLM',
      descricao:
        'Skill de agente que responde uma pergunta só: a mudança no prompt melhorou, piorou, ou a diferença está dentro do ruído? Fecha no código os atalhos que produzem um número com cara de rigor — escolher a métrica depois do resultado, mexer no conjunto entre variantes, rodar uma vez só. Compara com bootstrap pareado e trata "dentro do ruído" como veredito legítimo.',
    },
    {
      repo: 'CasaReel',
      titulo: 'CasaReel',
      descricao:
        'App iOS para anfitriões de hospedagem, em construção por fases. Na primeira, as fotos do imóvel viram um vídeo de apresentação renderizado no próprio aparelho; na segunda, um tour 3D navegável no navegador, capturado com ARKit num iPhone comum, sem exigir LiDAR. No protótipo atual, a captura vai para um worker que treina o Gaussian Splatting e filtra os splats defeituosos antes de renderizar. Swift 6 com concorrência estrita, SwiftUI e módulos SPM separando domínio e infraestrutura, com contrato OpenAPI, threat model e LGPD documentados antes do código.',
      status: 'em andamento',
    },
  ],

  indice: [
    {
      repo: 'Sistema_Notificacoes',
      titulo: 'Sistema de Notificações',
      descricao:
        'Notificações multicanal (in-app, e-mail, webhook) com preferências, entrega assíncrona com retry por canal e digest.',
    },
    {
      repo: 'Sistema_Filas',
      titulo: 'Sistema de Filas',
      descricao:
        'Fila de jobs sobre Redis escrita do zero: scripts Lua atômicos, prioridade, retry com backoff, dead-letter e recuperação de jobs travados.',
    },
    {
      repo: 'Sistema_Autenticacao',
      titulo: 'Sistema de Autenticação',
      descricao:
        'JWT com refresh rotacionado e detecção de reuso, proteção contra força bruta, verificação de e-mail e RBAC. Fastify, PostgreSQL e Redis.',
    },
    {
      repo: 'APi_Rest',
      titulo: 'API de Locação de Equipamentos',
      descricao:
        'API de locação de equipamentos: disponibilidade por período, alocação de unidade sob concorrência, Zod como fonte do OpenAPI.',
    },
    {
      repo: 'Sistema_Cache',
      titulo: 'Sistema de Cache',
      descricao:
        'Cache com LRU, LFU em O(1) e TTL trocáveis, duas camadas com invalidação coerente e proteção contra stampede.',
    },
    {
      repo: 'Chatbot',
      descricao:
        'Chatbot com RAG em FastAPI e pgvector, streaming por SSE e defesas contra prompt injection.',
    },
    {
      repo: 'Encurtador_URLs',
      titulo: 'Encurtador de URLs',
      descricao:
        'Encurtador com analytics que conta cliques sem atrasar o redirect, com slug aleatório, expiração e senha.',
    },
    {
      repo: 'Sistema_Upload_Arquivos',
      titulo: 'Upload de Arquivos',
      descricao:
        'Upload seguro: tipo validado pelos bytes reais, streaming sem carregar em memória, storage plugável e URL assinada.',
    },
    {
      repo: 'Gerenciador_Tarefas',
      titulo: 'Gerenciador de Tarefas',
      descricao: 'Tarefas com dependências, subtarefas e recorrência. Laravel, Inertia e React.',
    },
  ],

  projetosPrivados: [
    {
      nome: 'Dashboard para Clínica de Fisioterapia',
      descricao:
        'Sistema de gestão sob medida para um consultório de fisioterapia, substituindo uma ferramenta de baixo código. Agenda com sessões recorrentes e bloqueio de horário — a garantia de que dois pacientes não ocupam o mesmo horário mora no banco, numa constraint de exclusão, não no formulário. Ficha clínica, evolução dos atendimentos, painel financeiro com impostos e líquido, cobrança por Pix gerando o BR Code na chave do próprio profissional e recibo mensal em PDF.',
      stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
      origem: 'cliente',
      status: 'em produção',
    },
    {
      nome: 'Dashboard para Educadores Físicos',
      descricao:
        'Sistema para um profissional de educação física administrar seus alunos: anamnese, avaliação física com adipômetro (protocolo Pollock de 7 dobras) calculando percentual de gordura e composição corporal, evolução em gráficos, montagem de treinos com arrastar e soltar, agenda e relatórios em PDF.',
      stack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
      origem: 'cliente',
      status: 'em produção',
    },
    {
      nome: 'AudioTrans',
      descricao:
        'Pipeline de transcrição 100% local: FFmpeg extrai o áudio, detecção de voz (VAD) corta o silêncio e o Faster-Whisper transcreve em lote. Cada job fica rastreado no SQLite e o progresso chega a um dashboard React em tempo real por WebSocket — nenhum arquivo sai da máquina.',
      stack: ['Python', 'FastAPI', 'Faster-Whisper', 'WebSocket', 'SQLite', 'React'],
      origem: 'pessoal',
    },
  ],

  habilidades: {
    Linguagens: ['PHP', 'TypeScript', 'JavaScript', 'Python', 'C#', 'SQL', 'Java'],
    Backend: [
      'Laravel',
      'Node.js',
      'Express',
      'Fastify',
      'FastAPI',
      'Flask',
      '.NET',
      'Sanctum',
      'Prisma',
    ],
    Frontend: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'TanStack Query',
      'Zod',
      'React Hook Form',
      'shadcn/ui',
    ],
    Dados: ['SQL Server', 'PostgreSQL', 'Redis', 'SQLite', 'Supabase'],
    'Cloud e DevOps': ['AWS', 'Docker', 'Git/GitHub', 'CI/CD'],
    Qualidade: ['Pest', 'Vitest', 'Testes de integração', 'OpenAPI', 'Puppeteer', 'Scrum'],
  },

  formacao: [
    {
      titulo: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      instituicao: 'IFSP — Instituto Federal de São Paulo',
      ano: 'dez/2026',
    },
    { titulo: 'Certificação AWS', instituicao: 'Preparação em andamento', ano: '2026' },
    { titulo: 'Formação Cientista de Dados (47h)', instituicao: 'Udemy', ano: '2026' },
    { titulo: 'Laravel e Node.js', instituicao: 'EnterScience', ano: '2025' },
    {
      titulo: 'Cambridge English, B1/B2',
      instituicao: 'Cambridge Assessment English',
      ano: '2020',
    },
    { titulo: 'Intercâmbio de inglês (3 meses)', instituicao: 'GEOS — Canadá', ano: '—' },
  ],

  idiomas: ['Português — nativo', 'Inglês — avançado'],
};
