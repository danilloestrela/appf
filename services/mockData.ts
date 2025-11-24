import { NewsItem, LegalProcess, User, Benefit, TransparencyDoc } from '../types';

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Assembleia Geral Ordinária: Prestação de Contas 2024',
    summary: 'Convocamos todos os associados para a assembleia geral que ocorrerá no dia 15 de Dezembro.',
    content: 'A Diretoria Executiva da APPF, no uso de suas atribuições estatutárias, convoca os senhores associados para a Assembleia Geral Ordinária a realizar-se na sede da associação. Pauta: Prestação de contas do exercício 2024 e Previsão orçamentária 2025.',
    date: '2024-11-20',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    category: 'Institucional'
  },
  {
    id: '2',
    title: 'Vitória Jurídica: Ação dos 28,86% tem novo andamento',
    summary: 'O departamento jurídico informa sobre a recente movimentação no processo referente ao reajuste.',
    content: 'O processo número 00123/2010 que trata da incorporação dos 28,86% teve decisão favorável no TRF5. O escritório de advocacia conveniado já está tomando as providências para execução.',
    date: '2024-11-18',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    category: 'Jurídico'
  },
  {
    id: '3',
    title: 'Torneio de Integração Policial',
    summary: 'Inscreva-se para o torneio de futebol society que acontecerá no próximo mês.',
    content: 'Estão abertas as inscrições para o 5º Torneio de Integração APPF. O evento contará com churrasco e música ao vivo para as famílias.',
    date: '2024-11-10',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    category: 'Eventos'
  },
  {
    id: '4',
    title: 'Novo convênio com Rede de Academias',
    summary: 'Associados APPF agora têm 20% de desconto na rede SmartFit em toda a Paraíba.',
    content: 'Para utilizar o benefício, basta apresentar a carteirinha virtual disponível no Dashboard do associado.',
    date: '2024-11-05',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    category: 'Benefícios'
  }
];

export const MOCK_PROCESSES: LegalProcess[] = [
  {
    id: '1',
    number: '0800456-12.2023.4.05.8200',
    title: 'Ação Coletiva - Adicional de Fronteira',
    description: 'Ação visando o pagamento retroativo do adicional de fronteira para servidores lotados em áreas estratégicas.',
    status: 'Em Andamento',
    lastUpdate: '2024-10-15',
    isPublic: true
  },
  {
    id: '2',
    number: '0812345-88.2022.4.05.8200',
    title: 'Reajuste de Diárias',
    description: 'Processo administrativo convertido em judicial solicitando equiparação dos valores das diárias.',
    status: 'Suspenso',
    lastUpdate: '2024-09-20',
    isPublic: true
  },
  {
    id: '3',
    number: '0005555-33.2024.4.05.0000',
    title: 'Mandado de Segurança Coletivo',
    description: 'Defesa das prerrogativas funcionais dos Escrivães.',
    status: 'Concluído',
    lastUpdate: '2024-08-01',
    isPublic: false // Visible only on dashboard
  }
];

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Agente Silva',
  email: 'silva.pf@appf.org.br',
  role: 'member',
  cpf: '123.456.789-00',
  status: 'active',
  registrationDate: '2020-05-10',
  avatarUrl: 'https://picsum.photos/200/200?random=user'
};

export const MOCK_USERS = {
  admin: {
    id: 'admin-1',
    name: 'Administrador APPF',
    email: 'admin@appf.pb.br',
    role: 'admin' as const,
    cpf: '000.000.000-00',
    status: 'active' as const,
    registrationDate: '2015-01-01',
    avatarUrl: 'https://ui-avatars.com/api/?name=Admin&background=1e3a8a&color=fff'
  },
  judiciary: {
    id: 'jur-1',
    name: 'Diretor Jurídico',
    email: 'juridico@appf.pb.br',
    role: 'judiciary' as const,
    cpf: '111.111.111-11',
    status: 'active' as const,
    registrationDate: '2018-05-20',
    avatarUrl: 'https://ui-avatars.com/api/?name=Juridico&background=d97706&color=fff'
  },
  member: {
    id: 'mem-1',
    name: 'Agente Silva',
    email: 'silva@pf.gov.br',
    role: 'member' as const,
    cpf: '222.222.222-22',
    status: 'active' as const,
    registrationDate: '2020-03-10',
    avatarUrl: 'https://ui-avatars.com/api/?name=Silva&background=random'
  }
};

export const MOCK_BENEFITS: Benefit[] = [
  {
    id: '1',
    name: 'Rede SmartFit',
    category: 'Saúde',
    discount: 'Isenção de Matrícula + 15% OFF',
    description: 'Válido para o plano Black em todas as unidades da Paraíba.',
    location: 'Nacional',
    imageUrl: 'https://picsum.photos/400/300?random=101',
    link: '#'
  },
  {
    id: '2',
    name: 'Colégio Geo',
    category: 'Educação',
    discount: '20% na mensalidade',
    description: 'Desconto para dependentes diretos (filhos) do ensino fundamental ao médio.',
    location: 'João Pessoa / PB',
    imageUrl: 'https://picsum.photos/400/300?random=102',
    link: '#'
  },
  {
    id: '3',
    name: 'Drogasil',
    category: 'Saúde',
    discount: 'Até 45% em genéricos',
    description: 'Apresente o CPF cadastrado na associação no momento da compra.',
    location: 'Nacional',
    imageUrl: 'https://picsum.photos/400/300?random=103',
    link: '#'
  },
  {
    id: '4',
    name: 'Restaurante Nau',
    category: 'Gastronomia',
    discount: '10% no total da conta',
    description: 'Válido de segunda a quinta no jantar. Não cumulativo com outras promoções.',
    location: 'João Pessoa / PB',
    imageUrl: 'https://picsum.photos/400/300?random=104',
    link: '#'
  },
  {
    id: '5',
    name: 'CNA Inglês e Espanhol',
    category: 'Educação',
    discount: '30% no curso completo',
    description: 'Válido para novas matrículas nas unidades de Manaíra e Bancários.',
    location: 'João Pessoa / PB',
    imageUrl: 'https://picsum.photos/400/300?random=105',
    link: '#'
  },
  {
    id: '6',
    name: 'Cinema Cinépolis',
    category: 'Lazer',
    discount: '50% no ingresso (Meia)',
    description: 'Associados APPF pagam meia entrada em qualquer sessão mediante apresentação da carteira digital.',
    location: 'Manaíra Shopping',
    imageUrl: 'https://picsum.photos/400/300?random=106',
    link: '#'
  }
];

export const MOCK_DOCS: TransparencyDoc[] = [
  { id: '1', title: 'Estatuto Social da APPF-PB', type: 'Estatuto', date: '2020-01-15', size: '2.5 MB', isPublic: true },
  { id: '2', title: 'Regimento Interno do Clube de Benefícios', type: 'Administrativo', date: '2021-03-10', size: '1.2 MB', isPublic: true },
  { id: '3', title: 'Balancete Financeiro - 2024 (1º Semestre)', type: 'Financeiro', date: '2024-07-15', size: '3.8 MB', isPublic: false },
  { id: '4', title: 'Prestação de Contas Anual 2023', type: 'Financeiro', date: '2024-01-20', size: '5.1 MB', isPublic: false },
  { id: '5', title: 'Ata da Assembleia Geral Ordinária 05/2024', type: 'Atas', date: '2024-05-12', size: '1.5 MB', isPublic: false },
  { id: '6', title: 'Ata da Reunião da Diretoria 08/2024', type: 'Atas', date: '2024-08-05', size: '0.8 MB', isPublic: false },
];