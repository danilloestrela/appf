export interface User {
  id: string;
  name: string;
  email: string;
  role: 'member' | 'admin' | 'judiciary';
  cpf: string;
  status: 'active' | 'pending' | 'inactive';
  registrationDate: string;
  avatarUrl?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  imageUrl: string;
  category: 'Institucional' | 'Jurídico' | 'Eventos' | 'Benefícios';
}

export interface LegalProcess {
  id: string;
  number: string;
  title: string;
  description: string;
  status: 'Em Andamento' | 'Concluído' | 'Suspenso';
  lastUpdate: string;
  isPublic: boolean; // If false, only visible to members
}

export interface Benefit {
  id: string;
  name: string;
  category: 'Saúde' | 'Educação' | 'Lazer' | 'Serviços' | 'Gastronomia';
  discount: string;
  description: string;
  location: string;
  imageUrl: string;
  link?: string;
}

export interface TransparencyDoc {
  id: string;
  title: string;
  type: 'Estatuto' | 'Financeiro' | 'Atas' | 'Administrativo';
  date: string;
  size: string;
  isPublic: boolean;
  url?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}