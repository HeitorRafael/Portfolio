export type ProjectStatus = 'no-ar' | 'em-finalizacao' | 'estudo';

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  statusLabel: string;
  problem: string;
  decision: string;
  state: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export const statusColumns: { id: ProjectStatus; title: string; hint: string }[] = [
  { id: 'no-ar', title: 'No ar', hint: 'Utilizável hoje, com link público' },
  { id: 'em-finalizacao', title: 'Em finalização', hint: 'Na fila para ficar utilizável e documentado' },
  { id: 'estudo', title: 'Estudo / protótipo', hint: 'Aprendizado e conceito, sem promessa de produto' },
];

export const projects: Project[] = [
  {
    slug: 'gestor-de-tarefas',
    name: 'Gestor de Tarefas',
    tagline: 'Gestão de tempo e produtividade para uma operação real de importação/exportação.',
    status: 'em-finalizacao',
    statusLabel: 'Em finalização — demo pública a caminho',
    problem:
      'Uma empresa precisava enxergar tarefas, tempo e responsáveis num lugar só, em vez de depender de planilhas e mensagens soltas.',
    decision:
      'Construí uma aplicação full-stack com dashboard, controle de tarefas, relatórios e painel administrativo multiusuário — priorizando a leitura da operação: quem faz o quê, em quanto tempo, e onde trava.',
    state:
      'Projeto freelance entregue em 2025 para a Maximundi. Está na fila de finalização: limpeza do repositório, demo pública e README enxuto antes de virar case publicado.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'JWT', 'REST API'],
    image: '/images/gestor-dashboard.svg',
    imageAlt: 'Dashboard do Gestor de Tarefas com métricas de produtividade',
    imageWidth: 1100,
    imageHeight: 579,
    repoUrl: 'https://github.com/HeitorRafael/GestorDeTarefas',
    featured: true,
  },
  {
    slug: 'auto-zap',
    name: 'Auto-Zap',
    tagline: 'Automação de atendimento no WhatsApp com IA para pequenos negócios da Baixada Santista.',
    status: 'no-ar',
    statusLabel: 'No ar',
    problem:
      'Pequenos negócios perdem venda fora do horário comercial e gastam o dia respondendo as mesmas perguntas no WhatsApp.',
    decision:
      'Desenhei um atendimento automatizado com IA, base de conhecimento e passagem para humano quando a conversa sai do roteiro — automação para o repetitivo, gente para o que importa.',
    state:
      'Site no ar e estrutura de produto montada (frontend, infra e fluxos). Próximo passo da fila: alinhar nome, descrição e documentação pública.',
    stack: ['Next.js', 'TypeScript', 'n8n', 'Evolution API', 'OpenAI', 'PostgreSQL'],
    liveUrl: 'https://auto-zap-theta.vercel.app',
    repoUrl: 'https://github.com/HeitorRafael/Auto-Zap',
    featured: true,
  },
  {
    slug: 'vendinha',
    name: 'Vendinha — PDV Desktop',
    tagline: 'Ponto de venda para comércio local funcionar offline, sem depender da internet da loja.',
    status: 'no-ar',
    statusLabel: 'No ar — apresentação web',
    problem:
      'Comércio pequeno precisa vender, controlar estoque e fechar o caixa mesmo quando a conexão cai — a realidade que vejo todo dia no suporte a PDV.',
    decision:
      'Aplicação desktop offline-first com cadastro de clientes e produtos, pedidos, promoções e relatórios: o fluxo da loja inteira num programa só, pensado para quem opera o caixa.',
    state:
      'Apresentação web no ar com as telas do sistema. A versão desktop segue em evolução a partir do uso e do retorno de quem opera.',
    stack: ['Electron', 'React', 'TypeScript', 'SQLite'],
    image: '/images/vendinha-inicio.svg',
    imageAlt: 'Tela inicial do Vendinha, PDV desktop para comércio local',
    imageWidth: 1000,
    imageHeight: 669,
    liveUrl: 'https://vendinha-xi.vercel.app',
    featured: true,
  },
  {
    slug: 'gerador-de-orcamento',
    name: 'Gerador de Orçamento com IA',
    tagline: 'Orçamentos técnicos gerados com apoio de IA, com dashboard e exportação em PDF.',
    status: 'em-finalizacao',
    statusLabel: 'Em finalização — front e API sendo conectados',
    problem:
      'Montar orçamento técnico consome horas de quem deveria estar vendendo ou executando — e cada proposta sai num formato diferente.',
    decision:
      'Separei o sistema em API e frontend, com IA para estruturar a proposta a partir dos dados do pedido e exportação padronizada em PDF.',
    state:
      'As duas metades existem (API Express + front Angular); falta conectar as duas em produção e publicar um endereço único utilizável. Sem link até lá — não anuncio o que não abre.',
    stack: ['Angular', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL', 'Gemini'],
    repoUrl: 'https://github.com/HeitorRafael/GeradorDeOr-amento',
    featured: true,
  },
  {
    slug: 'atafacil',
    name: 'AtaFácil',
    tagline: 'Atas de condomínio a partir de áudio, com transcrição e organização automática.',
    status: 'em-finalizacao',
    statusLabel: 'Em finalização',
    problem: 'Síndicos e administradoras perdem horas transformando reunião gravada em ata formal.',
    decision: 'Pipeline de transcrição + IA para estruturar a ata, com autenticação, upload e painel de controle.',
    state: 'Na fila de finalização: higienizar o repositório e publicar demo utilizável.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Whisper', 'Claude'],
    repoUrl: 'https://github.com/HeitorRafael/atafacil',
  },
  {
    slug: 'mammypay',
    name: 'MammyPay',
    tagline: 'Contas mensais de idosos sob controle, com progresso visual e foto do boleto pago.',
    status: 'em-finalizacao',
    statusLabel: 'Em finalização',
    problem: 'Controlar vencimentos de quem não vive no aplicativo do banco gera esquecimento e multa.',
    decision: 'Interface simples, barra de progresso do mês, marcação de pagamento com foto e gráficos por categoria.',
    state: 'Estrutura completa com autenticação e dashboard; falta demo com dados de exemplo e documentação.',
    stack: ['React', 'TypeScript', 'Supabase', 'Recharts'],
    repoUrl: 'https://github.com/HeitorRafael/MammyPay',
  },
  {
    slug: 'fluxodia',
    name: 'FluxoDia',
    tagline: 'Agenda pessoal desktop com calendário, tarefas recorrentes e estatísticas — 100% offline.',
    status: 'em-finalizacao',
    statusLabel: 'Em finalização',
    problem: 'Ferramentas de agenda ou são pesadas demais ou exigem conta e conexão para o básico.',
    decision: 'Aplicação desktop offline com páginas de hoje, calendário, lista e estatísticas de produtividade.',
    state: 'Páginas reais funcionando localmente; falta build instalável e README.',
    stack: ['Electron', 'React', 'SQLite', 'Recharts'],
    repoUrl: 'https://github.com/HeitorRafael/FluxoDia',
  },
  {
    slug: 'respirar',
    name: 'RespirAr',
    tagline: 'Mapa colaborativo e gamificado de narinas entupidas — o Waze do nariz entupido.',
    status: 'em-finalizacao',
    statusLabel: 'Em finalização',
    problem: 'Ninguém sabe onde o ar está pior na cidade até sair de casa e descobrir do pior jeito.',
    decision: 'Reportes geolocalizados com mapa de calor que expira, ranking de bairros e tom leve para incentivar participação.',
    state: 'Pequeno e memorável; próximo passo é demo pública utilizável.',
    stack: ['React', 'TypeScript', 'Leaflet', 'Supabase', 'PWA'],
    repoUrl: 'https://github.com/HeitorRafael/RespirAr',
  },
  {
    slug: 'helpdesk-saas',
    name: 'Helpdesk SaaS',
    tagline: 'Fundação multi-tenant de helpdesk — o problema que vivo no suporte, virando produto.',
    status: 'estudo',
    statusLabel: 'Estudo — fundação técnica',
    problem: 'Suporte sem processo vira fila invisível: ninguém sabe prioridade, prazo nem responsável.',
    decision: 'Comecei pela fundação multi-tenant documentada antes das telas, para o produto nascer com a operação em mente.',
    state: 'Fundação técnica documentada, ainda sem funcionalidade de negócio. Candidato natural a subir de coluna.',
    stack: ['TypeScript', 'Next.js'],
    repoUrl: 'https://github.com/HeitorRafael/helpdesk-saas',
  },
  {
    slug: 'fungifresh',
    name: 'FungiFresh',
    tagline: 'Protótipo de e-commerce para cogumelos artesanais, do design system ao fluxo de compra.',
    status: 'estudo',
    statusLabel: 'Protótipo de UX/UI',
    problem: 'Produto artesanal com história boa costuma vender por uma vitrine que não conta essa história.',
    decision: 'Protótipo completo no Figma: identidade, design system e fluxo de compra de ponta a ponta.',
    state: 'Protótipo de design, rotulado como protótipo — sem código de loja por trás.',
    stack: ['Figma', 'UX/UI', 'Design System'],
    image: '/images/fungifresh.svg',
    imageAlt: 'Tela do protótipo FungiFresh, e-commerce de cogumelos artesanais',
    imageWidth: 1000,
    imageHeight: 562,
  },
];

export const operationKpis = [
  { value: '200+', label: 'clientes ERP/PDV', context: 'na operação que atendo na GenPac' },
  { value: '~30', label: 'chamados por dia', context: 'volume diário da operação de suporte' },
  {
    value: '500+',
    label: 'clientes em 6 horas',
    context: 'abertura de implantação em Suzano/SP que acompanhei orientando os caixas',
  },
  {
    value: '10 anos',
    label: 'de gastronomia',
    context: 'chef e professor — gestão de brigada, processo e treinamento',
  },
];

export const timeline = [
  {
    period: '2014 — 2022',
    title: 'Chef de cozinha',
    text: 'Brigada, mise en place e padrão de entrega sob pressão. Gestão de equipe e processo antes de virar código.',
  },
  {
    period: '2018',
    title: 'Tecnólogo em Gastronomia — HOTEC',
    text: 'Formação que virou base de gestão, custos e operação.',
  },
  {
    period: '2022 — 2024',
    title: 'Professor de gastronomia',
    text: 'Treinar gente para executar processo com autonomia — a mesma habilidade que uso implantando sistema em loja.',
  },
  {
    period: 'jul/2025',
    title: 'Freelance — sistema de gestão de tempo',
    text: 'Produto full-stack para cliente real (Maximundi): dashboard, tarefas, relatórios e painel administrativo.',
  },
  {
    period: 'jan — mar/2026',
    title: 'Estágio em produto — Prefeitura de Praia Grande',
    text: 'Levantamento de requisitos, mapeamento de processos e relatórios analíticos.',
  },
  {
    period: 'mar/2026 — atual',
    title: 'Suporte e implantação ERP/PDV — GenPac',
    text: 'Operação com 200+ clientes e ~30 chamados/dia: configuração, certificado digital, instalações remotas, arquivos fiscais e treinamento das lojas.',
  },
  {
    period: 'jun/2026',
    title: 'Tecnólogo em ADS — FATEC',
    text: 'Análise e Desenvolvimento de Sistemas concluído. Rumo declarado: gestão e produto em tecnologia.',
  },
];
