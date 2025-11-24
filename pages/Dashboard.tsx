
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { User as UserIcon, Shield, CreditCard, Settings, FileText, Users, Newspaper, CheckCircle, AlertCircle, Plus, Trash2, Edit, List, Save, Globe, Scale, X, ShoppingBag, FolderOpen } from 'lucide-react';
import { supabase } from '../services/supabase';
import { User, LegalProcess, Benefit, TransparencyDoc } from '../types';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'admin_news' | 'admin_users' | 'legal_manage' | 'site_editor' | 'admin_benefits' | 'admin_docs'>('overview');

  if (!user) return null;

  const isAdmin = user.role === 'admin';
  const isJudiciary = user.role === 'judiciary';

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex items-center space-x-4">
             <div className="h-16 w-16 bg-pf-dark rounded-full flex items-center justify-center text-pf-gold">
                <Shield size={32} />
             </div>
             <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    {isAdmin ? 'Painel Administrativo' : 
                    isJudiciary ? 'Painel do Jurídico' : 'Área do Associado'}
                </h1>
                <p className="text-gray-500">
                    Bem-vindo(a), {user.name}. 
                    <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                        {user.role === 'member' ? 'Associado' : user.role === 'admin' ? 'Administrador' : 'Judiciário'}
                    </span>
                </p>
             </div>
          </div>
          
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
             <button 
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${activeTab === 'overview' ? 'bg-pf-blue text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
             >
                <UserIcon size={16} className="mr-2"/> Visão Geral
             </button>
             
             {isAdmin && (
                <>
                    <button 
                        onClick={() => setActiveTab('admin_users')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${activeTab === 'admin_users' ? 'bg-pf-blue text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        <Users size={16} className="mr-2"/> Associados
                    </button>
                    <button 
                        onClick={() => setActiveTab('admin_news')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${activeTab === 'admin_news' ? 'bg-pf-blue text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        <Newspaper size={16} className="mr-2"/> Notícias
                    </button>
                    <button 
                        onClick={() => setActiveTab('admin_benefits')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${activeTab === 'admin_benefits' ? 'bg-pf-blue text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        <ShoppingBag size={16} className="mr-2"/> Benefícios
                    </button>
                    <button 
                        onClick={() => setActiveTab('admin_docs')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${activeTab === 'admin_docs' ? 'bg-pf-blue text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        <FolderOpen size={16} className="mr-2"/> Arquivos
                    </button>
                    <button 
                        onClick={() => setActiveTab('site_editor')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${activeTab === 'site_editor' ? 'bg-pf-blue text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        <Globe size={16} className="mr-2"/> Site
                    </button>
                </>
             )}

             {(isAdmin || isJudiciary) && (
                <button 
                    onClick={() => setActiveTab('legal_manage')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${activeTab === 'legal_manage' ? 'bg-pf-blue text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                >
                    <Scale size={16} className="mr-2"/> Processos
                </button>
             )}
          </div>
        </div>

        {/* Content Area */}
        <div className="transition-all duration-300">
            {activeTab === 'overview' && <OverviewTab user={user} />}
            {activeTab === 'admin_users' && isAdmin && <AdminUsersTab />}
            {activeTab === 'admin_news' && isAdmin && <AdminNewsTab />}
            {activeTab === 'admin_benefits' && isAdmin && <AdminBenefitsTab />}
            {activeTab === 'admin_docs' && isAdmin && <AdminDocumentsTab />}
            {activeTab === 'legal_manage' && (isAdmin || isJudiciary) && <LegalManageTab />}
            {activeTab === 'site_editor' && isAdmin && <SiteEditorTab />}
        </div>
      </div>
    </div>
  );
};

// --- Components for Tabs ---

const OverviewTab: React.FC<{user: User}> = ({ user }) => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - ID Card */}
        <div className="lg:col-span-1 space-y-6">
            <h3 className="font-bold text-gray-800 text-lg">Identidade Funcional</h3>
            {/* Virtual ID Card */}
            <div className="bg-gradient-to-br from-pf-dark to-slate-800 rounded-2xl p-6 shadow-2xl text-white relative overflow-hidden aspect-[1.58/1] border-t border-white/10">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                    <Shield size={180} />
                </div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pf-gold blur-3xl opacity-20 rounded-full pointer-events-none"></div>
                
                <div className="relative z-10 flex flex-col h-full justify-between">
                    <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-2">
                            <Shield className="text-pf-gold h-10 w-10 drop-shadow-lg" />
                            <div className="flex flex-col">
                                <span className="font-bold text-xl tracking-widest leading-none">APPF</span>
                                <span className="text-[10px] tracking-[0.2em] text-gray-300">PARAÍBA</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                             <span className={`text-[10px] px-2 py-0.5 rounded-sm font-bold uppercase tracking-wide mb-1 ${user.status === 'active' ? 'bg-green-500/90 text-white' : 'bg-yellow-500/90 text-black'}`}>
                                {user.status === 'active' ? 'Ativo' : 'Pendente'}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-end space-x-4 mt-2">
                        <div className="w-24 h-28 bg-gray-200 rounded-md overflow-hidden border-2 border-white/20 shadow-inner relative">
                             {user.avatarUrl ? (
                                <img src={user.avatarUrl} alt="User" className="w-full h-full object-cover" />
                             ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                    <UserIcon />
                                </div>
                             )}
                        </div>
                        <div className="flex-1 pb-1">
                            <p className="text-[10px] text-pf-gold uppercase font-bold tracking-wider mb-0.5">Nome do Associado</p>
                            <p className="font-bold text-lg leading-tight mb-3 font-sans">{user.name}</p>
                            
                            <p className="text-[10px] text-pf-gold uppercase font-bold tracking-wider mb-0.5">CPF</p>
                            <p className="font-mono text-sm tracking-wide opacity-90">{user.cpf}</p>
                        </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-end">
                        <div>
                            <p className="text-[10px] text-gray-400 uppercase tracking-wider">Categoria</p>
                            <p className="text-sm font-medium uppercase text-gray-200">{user.role === 'admin' ? 'Administrador' : user.role === 'judiciary' ? 'Judiciário' : 'Sindicalizado'}</p>
                        </div>
                        <p className="text-pf-gold text-[10px] font-bold tracking-widest opacity-80">VÁLIDA EM TODO TERRITÓRIO</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-4">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center"><Settings size={18} className="mr-2"/> Configurações</h3>
                <ul className="space-y-2">
                    <li><button onClick={() => alert('Em breve')} className="w-full text-left text-sm text-gray-600 hover:text-pf-blue hover:bg-blue-50 p-2 rounded transition-colors">Atualizar Dados Cadastrais</button></li>
                    <li><button onClick={() => alert('Em breve')} className="w-full text-left text-sm text-gray-600 hover:text-pf-blue hover:bg-blue-50 p-2 rounded transition-colors">Alterar Senha</button></li>
                </ul>
            </div>
        </div>

        {/* Right Column - Actions & Info */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* Status Alert */}
            {user.status === 'active' ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 flex items-start shadow-sm">
                    <div className="flex-shrink-0 bg-green-100 p-2 rounded-full">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="ml-4">
                        <h3 className="text-lg font-bold text-green-800">Situação Regular</h3>
                        <div className="mt-1 text-green-700">
                            <p>Sua associação está ativa. Você tem acesso a todos os benefícios e convênios.</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex items-start shadow-sm">
                     <div className="flex-shrink-0 bg-amber-100 p-2 rounded-full">
                        <AlertCircle className="h-6 w-6 text-amber-600" />
                    </div>
                    <div className="ml-4">
                        <h3 className="text-lg font-bold text-amber-800">Cadastro em Análise</h3>
                        <p className="mt-1 text-amber-700">Seu cadastro foi recebido e está aguardando validação pela diretoria executiva. Algumas funções podem estar limitadas.</p>
                    </div>
                </div>
            )}

            {/* Quick Actions Grid */}
            <h3 className="font-bold text-gray-800 text-lg">Serviços Rápidos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-pf-blue hover:shadow-md transition-all cursor-pointer group">
                    <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-pf-blue transition-colors">
                        <FileText className="text-pf-blue group-hover:text-white transition-colors h-7 w-7" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-lg">Meus Processos</h4>
                    <p className="text-sm text-gray-500 mt-2">Acompanhe o andamento das ações judiciais individuais e coletivas.</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-pf-gold hover:shadow-md transition-all cursor-pointer group">
                    <div className="bg-amber-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-pf-gold transition-colors">
                        <CreditCard className="text-pf-gold group-hover:text-white transition-colors h-7 w-7" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-lg">Clube de Vantagens</h4>
                    <p className="text-sm text-gray-500 mt-2">Acesse descontos exclusivos em farmácias, escolas e academias.</p>
                </div>
            </div>
        </div>
    </div>
);

const AdminUsersTab: React.FC = () => {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        setLoading(true);
        const { data } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
        if (data) {
            setUsers(data);
        } else {
             setUsers([
                { id: '1', name: 'João Silva', email: 'joao@example.com', role: 'member', status: 'pending', created_at: '2024-02-20' },
                { id: '2', name: 'Maria Souza', email: 'maria@example.com', role: 'admin', status: 'active', created_at: '2023-01-15' }
            ]);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const updateUserStatus = async (id: string, status: string) => {
        const { error } = await supabase.from('profiles').update({ status }).eq('id', id);
        if (!error) fetchUsers();
        else alert("Erro ao atualizar status");
    };

    const updateUserRole = async (id: string, role: string) => {
         const { error } = await supabase.from('profiles').update({ role }).eq('id', id);
        if (!error) fetchUsers();
        else alert("Erro ao atualizar função");
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                <h3 className="text-lg font-bold text-gray-900">Gerenciar Associados</h3>
                <span className="text-sm text-gray-500">{users.length} registros</span>
            </div>
            {loading ? <div className="p-10 text-center text-gray-500">Carregando dados...</div> : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Associado</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email/CPF</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Função</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {users.map((u) => (
                                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="h-8 w-8 rounded-full bg-pf-blue/10 flex items-center justify-center text-pf-blue font-bold">
                                                {u.name.charAt(0)}
                                            </div>
                                            <div className="ml-3">
                                                <div className="text-sm font-medium text-gray-900">{u.name}</div>
                                                <div className="text-xs text-gray-500">Desde {new Date(u.created_at || Date.now()).toLocaleDateString()}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{u.email}</div>
                                        <div className="text-xs text-gray-500">{u.cpf}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${u.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                            {u.status === 'active' ? 'Ativo' : 'Pendente'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                         <select 
                                            value={u.role} 
                                            onChange={(e) => updateUserRole(u.id, e.target.value)}
                                            className="text-sm border-gray-300 rounded-md shadow-sm focus:border-pf-blue focus:ring focus:ring-pf-blue focus:ring-opacity-50 py-1"
                                         >
                                            <option value="member">Associado</option>
                                            <option value="judiciary">Judiciário</option>
                                            <option value="admin">Admin</option>
                                         </select>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        {u.status !== 'active' && (
                                            <button onClick={() => updateUserStatus(u.id, 'active')} className="text-green-600 hover:text-green-900 mr-4 font-bold">Aprovar</button>
                                        )}
                                        {u.status === 'active' && (
                                             <button onClick={() => updateUserStatus(u.id, 'inactive')} className="text-red-600 hover:text-red-900 mr-4">Suspender</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

const AdminNewsTab: React.FC = () => {
    const [title, setTitle] = useState('');
    const [summary, setSummary] = useState('');
    const [content, setContent] = useState('');
    const [imageUrl, setImageUrl] = useState('https://picsum.photos/800/600');
    const [category, setCategory] = useState('Institucional');
    const [loading, setLoading] = useState(false);
    const [newsList, setNewsList] = useState<any[]>([]);

    const fetchNews = async () => {
        const { data } = await supabase.from('news').select('*').order('date', { ascending: false });
        if (data) setNewsList(data);
    };

    useEffect(() => {
        fetchNews();
    }, []);

    const handlePublish = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { error } = await supabase.from('news').insert([
            { title, summary, content, category, date: new Date(), image_url: imageUrl }
        ]);

        if (error) {
            alert('Erro ao publicar. Verifique a tabela "news" no Supabase.');
        } else {
            alert('Notícia publicada com sucesso!');
            setTitle('');
            setSummary('');
            setContent('');
            fetchNews();
        }
        setLoading(false);
    };

    const deleteNews = async (id: string) => {
        if(window.confirm("Deseja realmente excluir esta notícia?")) {
            await supabase.from('news').delete().eq('id', id);
            fetchNews();
        }
    };

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                        <Plus size={20} className="mr-2 text-pf-blue"/> Publicar Nova Notícia
                    </h3>
                    <form onSubmit={handlePublish} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Título da Matéria</label>
                            <input type="text" required value={title} onChange={e => setTitle(e.target.value)} className="block w-full border border-gray-300 rounded-lg shadow-sm p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                                <select value={category} onChange={e => setCategory(e.target.value)} className="block w-full border border-gray-300 rounded-lg shadow-sm p-2.5 focus:ring-pf-blue focus:border-pf-blue">
                                    <option>Institucional</option>
                                    <option>Jurídico</option>
                                    <option>Eventos</option>
                                    <option>Benefícios</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">URL da Imagem</label>
                                <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="block w-full border border-gray-300 rounded-lg shadow-sm p-2.5"/>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Resumo (Subtítulo)</label>
                            <input type="text" required value={summary} onChange={e => setSummary(e.target.value)} className="block w-full border border-gray-300 rounded-lg shadow-sm p-2.5"/>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Conteúdo Completo</label>
                            <textarea required rows={6} value={content} onChange={e => setContent(e.target.value)} className="block w-full border border-gray-300 rounded-lg shadow-sm p-2.5"></textarea>
                        </div>
                        <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-pf-blue hover:bg-blue-800 focus:outline-none transition-colors">
                            {loading ? 'Publicando...' : 'Publicar Notícia'}
                        </button>
                    </form>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                        <Newspaper size={20} className="mr-2 text-pf-blue"/> Pré-visualização
                    </h3>
                    {title ? (
                        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                            <img src={imageUrl} className="w-full h-48 object-cover" alt="Preview"/>
                            <div className="p-4">
                                <span className="text-xs font-bold text-pf-blue uppercase mb-1 block">{category}</span>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">{title}</h4>
                                <p className="text-sm text-gray-600 mb-3">{summary}</p>
                                <div className="text-xs text-gray-400">Publicado em {new Date().toLocaleDateString()}</div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-xl text-gray-400">
                            Preencha o formulário para visualizar
                        </div>
                    )}
                </div>
            </div>

            {/* Existing News List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center"><List size={18} className="mr-2"/> Notícias Publicadas</h3>
                </div>
                <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                    {newsList.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">Nenhuma notícia encontrada.</div>
                    ) : (
                        newsList.map(news => (
                            <div key={news.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                                <div className="flex items-center space-x-4">
                                    <img src={news.image_url} alt="" className="w-16 h-12 object-cover rounded" />
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-900">{news.title}</h4>
                                        <span className="text-xs text-gray-500">{new Date(news.date).toLocaleDateString()} - {news.category}</span>
                                    </div>
                                </div>
                                <button onClick={() => deleteNews(news.id)} className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

const LegalManageTab: React.FC = () => {
    const [processes, setProcesses] = useState<LegalProcess[]>([]);
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    
    // Form State
    const [formId, setFormId] = useState<string | null>(null);
    const [number, setNumber] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('Em Andamento');
    const [isPublic, setIsPublic] = useState(true);

    const fetchProcesses = async () => {
        setLoading(true);
        const { data } = await supabase.from('legal_processes').select('*').order('last_update', { ascending: false });
        if (data) {
             const mapped: LegalProcess[] = data.map((p: any) => ({
                id: p.id,
                number: p.number,
                title: p.title,
                description: p.description,
                status: p.status,
                lastUpdate: p.last_update,
                isPublic: p.is_public
            }));
            setProcesses(mapped);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchProcesses();
    }, []);

    const resetForm = () => {
        setFormId(null);
        setNumber('');
        setTitle('');
        setDescription('');
        setStatus('Em Andamento');
        setIsPublic(true);
        setIsEditing(false);
    }

    const handleEdit = (proc: LegalProcess) => {
        setFormId(proc.id);
        setNumber(proc.number);
        setTitle(proc.title);
        setDescription(proc.description);
        setStatus(proc.status as string);
        setIsPublic(proc.isPublic);
        setIsEditing(true);
    }

    const handleDelete = async (id: string) => {
        if(window.confirm('Tem certeza que deseja remover este processo?')) {
            await supabase.from('legal_processes').delete().eq('id', id);
            fetchProcesses();
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = {
            number,
            title,
            description,
            status,
            is_public: isPublic,
            last_update: new Date()
        };

        if (formId) {
            // Update
            await supabase.from('legal_processes').update(payload).eq('id', formId);
        } else {
            // Insert
            await supabase.from('legal_processes').insert([payload]);
        }
        resetForm();
        fetchProcesses();
    }

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                 <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center">
                        {isEditing ? <Edit size={20} className="mr-2 text-pf-blue"/> : <Plus size={20} className="mr-2 text-pf-blue"/>}
                        {isEditing ? 'Editar Processo' : 'Cadastrar Novo Processo'}
                    </h3>
                    {isEditing && (
                        <button onClick={resetForm} className="text-sm text-gray-500 hover:text-gray-700 flex items-center">
                            <X size={16} className="mr-1"/> Cancelar Edição
                        </button>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                         <label className="block text-sm font-medium text-gray-700 mb-1">Título da Ação</label>
                         <input required type="text" value={title} onChange={e => setTitle(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Número do Processo</label>
                         <input required type="text" value={number} onChange={e => setNumber(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Status Atual</label>
                         <select value={status} onChange={e => setStatus(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue">
                             <option>Em Andamento</option>
                             <option>Suspenso</option>
                             <option>Concluído</option>
                             <option>Arquivado</option>
                         </select>
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Descrição / Andamento</label>
                        <textarea required rows={3} value={description} onChange={e => setDescription(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"></textarea>
                    </div>
                    <div className="md:col-span-2 flex items-center">
                        <input id="public-check" type="checkbox" checked={isPublic} onChange={e => setIsPublic(e.target.checked)} className="h-4 w-4 text-pf-blue border-gray-300 rounded"/>
                        <label htmlFor="public-check" className="ml-2 block text-sm text-gray-900">Visível publicamente (não requer login)</label>
                    </div>
                    <div className="md:col-span-2 pt-2">
                        <button type="submit" className="w-full md:w-auto px-6 py-2 bg-pf-blue text-white font-medium rounded-lg hover:bg-blue-800 transition-colors">
                            {isEditing ? 'Atualizar Processo' : 'Cadastrar Processo'}
                        </button>
                    </div>
                </form>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                     <h3 className="text-lg font-bold text-gray-900">Processos Cadastrados</h3>
                </div>
                {loading ? <div className="p-8 text-center">Carregando...</div> : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Processo</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Visibilidade</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {processes.map(proc => (
                                <tr key={proc.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-gray-900">{proc.title}</div>
                                        <div className="text-xs text-gray-500">{proc.number}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                            ${proc.status === 'Em Andamento' ? 'bg-green-100 text-green-800' : 
                                              proc.status === 'Concluído' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {proc.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {proc.isPublic ? 'Público' : 'Restrito (Associados)'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => handleEdit(proc)} className="text-pf-blue hover:text-blue-900 mr-4">
                                            <Edit size={18} />
                                        </button>
                                        <button onClick={() => handleDelete(proc.id)} className="text-red-600 hover:text-red-900">
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                )}
            </div>
        </div>
    );
}

const SiteEditorTab: React.FC = () => {
    const [content, setContent] = useState({ history: '', mission: '', values: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchContent = async () => {
            const { data } = await supabase.from('site_content').select('*');
            if (data) {
                const newContent: any = { ...content };
                data.forEach((item: any) => {
                    if (item.section_key in newContent) {
                        newContent[item.section_key] = item.content;
                    }
                });
                setContent(newContent);
            }
        };
        fetchContent();
    }, []);

    const handleSave = async () => {
        setLoading(true);
        const updates = [
            { section_key: 'history', content: content.history },
            { section_key: 'mission', content: content.mission },
            { section_key: 'values', content: content.values },
        ];

        const { error } = await supabase.from('site_content').upsert(updates, { onConflict: 'section_key' });
        
        if (error) {
            alert('Erro ao salvar alterações.');
            console.error(error);
        } else {
            alert('Conteúdo do site atualizado com sucesso!');
        }
        setLoading(false);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="mb-6 border-b border-gray-200 pb-4">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                    <Globe size={20} className="mr-2 text-pf-blue"/> Editor de Conteúdo Institucional
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                    Edite os textos que aparecem na página "A Associação". As alterações são refletidas instantaneamente.
                </p>
            </div>
            
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Nossa História</label>
                    <textarea 
                        rows={6} 
                        className="block w-full border border-gray-300 rounded-lg p-3 focus:ring-pf-blue focus:border-pf-blue"
                        value={content.history}
                        onChange={(e) => setContent({...content, history: e.target.value})}
                        placeholder="Escreva a história da associação..."
                    ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Missão</label>
                        <textarea 
                            rows={4} 
                            className="block w-full border border-gray-300 rounded-lg p-3 focus:ring-pf-blue focus:border-pf-blue"
                            value={content.mission}
                            onChange={(e) => setContent({...content, mission: e.target.value})}
                        ></textarea>
                    </div>
                    <div>
                         <label className="block text-sm font-bold text-gray-700 mb-2">Valores</label>
                        <textarea 
                            rows={4} 
                            className="block w-full border border-gray-300 rounded-lg p-3 focus:ring-pf-blue focus:border-pf-blue"
                            value={content.values}
                            onChange={(e) => setContent({...content, values: e.target.value})}
                        ></textarea>
                    </div>
                </div>

                <div className="pt-4 flex justify-end">
                    <button 
                        onClick={handleSave} 
                        disabled={loading}
                        className="flex items-center px-6 py-3 bg-pf-gold text-pf-dark font-bold rounded-lg hover:bg-amber-600 hover:text-white transition-colors shadow-sm"
                    >
                        <Save size={18} className="mr-2" />
                        {loading ? 'Salvando...' : 'Salvar Alterações'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const AdminBenefitsTab: React.FC = () => {
    const [benefits, setBenefits] = useState<Benefit[]>([]);
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    
    // Form
    const [formId, setFormId] = useState<string | null>(null);
    const [name, setName] = useState('');
    const [category, setCategory] = useState('Saúde');
    const [discount, setDiscount] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [link, setLink] = useState('');

    const fetchBenefits = async () => {
        setLoading(true);
        const { data } = await supabase.from('benefits').select('*');
        if (data && data.length > 0) {
            setBenefits(data as Benefit[]);
        }
        setLoading(false);
    };

    useEffect(() => { fetchBenefits(); }, []);

    const resetForm = () => {
        setFormId(null);
        setName('');
        setCategory('Saúde');
        setDiscount('');
        setDescription('');
        setLocation('');
        setImageUrl('');
        setLink('');
        setIsEditing(false);
    };

    const handleEdit = (b: Benefit) => {
        setFormId(b.id);
        setName(b.name);
        setCategory(b.category);
        setDiscount(b.discount);
        setDescription(b.description);
        setLocation(b.location);
        setImageUrl(b.imageUrl);
        setLink(b.link || '');
        setIsEditing(true);
    };

    const handleDelete = async (id: string) => {
        if(window.confirm('Remover este parceiro?')) {
            await supabase.from('benefits').delete().eq('id', id);
            fetchBenefits();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { name, category, discount, description, location, image_url: imageUrl, link };
        
        if (formId) {
            await supabase.from('benefits').update(payload).eq('id', formId);
        } else {
            await supabase.from('benefits').insert([payload]);
        }
        resetForm();
        fetchBenefits();
    };

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center">
                        {isEditing ? <Edit size={20} className="mr-2 text-pf-blue"/> : <Plus size={20} className="mr-2 text-pf-blue"/>}
                        {isEditing ? 'Editar Parceiro' : 'Adicionar Novo Parceiro'}
                    </h3>
                    {isEditing && (
                        <button onClick={resetForm} className="text-sm text-gray-500 hover:text-gray-700 flex items-center">
                            <X size={16} className="mr-1"/> Cancelar
                        </button>
                    )}
                </div>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Parceiro</label>
                         <input required type="text" value={name} onChange={e => setName(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                         <select value={category} onChange={e => setCategory(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue">
                             {['Saúde', 'Educação', 'Lazer', 'Serviços', 'Gastronomia'].map(c => <option key={c}>{c}</option>)}
                         </select>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Desconto Oferecido</label>
                         <input required type="text" value={discount} onChange={e => setDiscount(e.target.value)} placeholder="Ex: 20% OFF" className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Localização</label>
                         <input required type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="Ex: João Pessoa / PB" className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                        <textarea required rows={2} value={description} onChange={e => setDescription(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">URL da Imagem (Logo/Foto)</label>
                        <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Link (Site/Instagram)</label>
                        <input type="text" value={link} onChange={e => setLink(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div className="md:col-span-2 pt-2">
                        <button type="submit" className="w-full md:w-auto px-6 py-2 bg-pf-blue text-white font-medium rounded-lg hover:bg-blue-800 transition-colors">
                            {isEditing ? 'Atualizar' : 'Cadastrar'}
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {benefits.map(b => (
                    <div key={b.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
                        <div className="flex items-center space-x-4">
                            <div className="h-12 w-12 bg-gray-100 rounded-md overflow-hidden">
                                {b.imageUrl ? <img src={b.imageUrl} alt="" className="h-full w-full object-cover" /> : <ShoppingBag className="h-6 w-6 m-3 text-gray-400"/>}
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900">{b.name}</h4>
                                <p className="text-sm text-gray-500">{b.category} • {b.discount}</p>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button onClick={() => handleEdit(b)} className="p-2 text-pf-blue hover:bg-blue-50 rounded-full"><Edit size={18}/></button>
                            <button onClick={() => handleDelete(b.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-full"><Trash2 size={18}/></button>
                        </div>
                    </div>
                ))}
                {benefits.length === 0 && <div className="text-center text-gray-500">Nenhum parceiro cadastrado.</div>}
            </div>
        </div>
    );
}

const AdminDocumentsTab: React.FC = () => {
    const [docs, setDocs] = useState<TransparencyDoc[]>([]);
    const [loading, setLoading] = useState(false);
    
    // Form
    const [title, setTitle] = useState('');
    const [type, setType] = useState('Administrativo');
    const [date, setDate] = useState('');
    const [size, setSize] = useState('');
    const [url, setUrl] = useState('');
    const [isPublic, setIsPublic] = useState(false);

    const fetchDocs = async () => {
        setLoading(true);
        const { data } = await supabase.from('documents').select('*').order('date', { ascending: false });
        if (data && data.length > 0) {
            setDocs(data.map((d:any) => ({...d, isPublic: d.is_public})));
        }
        setLoading(false);
    };

    useEffect(() => { fetchDocs(); }, []);

    const handleDelete = async (id: string) => {
        if(window.confirm('Excluir documento?')) {
            await supabase.from('documents').delete().eq('id', id);
            fetchDocs();
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { title, type, date, size, url, is_public: isPublic };
        await supabase.from('documents').insert([payload]);
        
        setTitle('');
        setUrl('');
        setSize('');
        fetchDocs();
    };

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 flex items-center mb-6">
                    <Plus size={20} className="mr-2 text-pf-blue"/> Novo Documento
                </h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                         <label className="block text-sm font-medium text-gray-700 mb-1">Título do Documento</label>
                         <input required type="text" value={title} onChange={e => setTitle(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                         <select value={type} onChange={e => setType(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue">
                             {['Estatuto', 'Financeiro', 'Atas', 'Administrativo'].map(c => <option key={c}>{c}</option>)}
                         </select>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Data de Referência</label>
                         <input required type="date" value={date} onChange={e => setDate(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">Tamanho (Ex: 2MB)</label>
                         <input required type="text" value={size} onChange={e => setSize(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-gray-700 mb-1">URL do Arquivo</label>
                         <input required type="text" value={url} onChange={e => setUrl(e.target.value)} className="block w-full border border-gray-300 rounded-lg p-2.5 focus:ring-pf-blue focus:border-pf-blue"/>
                    </div>
                    <div className="md:col-span-2 flex items-center">
                        <input id="public-doc" type="checkbox" checked={isPublic} onChange={e => setIsPublic(e.target.checked)} className="h-4 w-4 text-pf-blue border-gray-300 rounded"/>
                        <label htmlFor="public-doc" className="ml-2 block text-sm text-gray-900">Documento Público (acessível sem login)</label>
                    </div>
                    <div className="md:col-span-2 pt-2">
                        <button type="submit" className="px-6 py-2 bg-pf-blue text-white font-medium rounded-lg hover:bg-blue-800 transition-colors">
                            Adicionar Arquivo
                        </button>
                    </div>
                </form>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                     <h3 className="text-lg font-bold text-gray-900">Arquivos Disponíveis</h3>
                </div>
                <div className="divide-y divide-gray-200">
                    {docs.map(doc => (
                        <div key={doc.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                            <div className="flex items-center space-x-3">
                                <FileText className="text-gray-400"/>
                                <div>
                                    <h4 className="font-medium text-gray-900">{doc.title}</h4>
                                    <p className="text-xs text-gray-500">{new Date(doc.date).toLocaleDateString()} • {doc.type} • {doc.size}</p>
                                </div>
                            </div>
                            <button onClick={() => handleDelete(doc.id)} className="text-red-600 hover:text-red-900 p-2"><Trash2 size={18}/></button>
                        </div>
                    ))}
                    {docs.length === 0 && <div className="p-8 text-center text-gray-500">Nenhum documento encontrado.</div>}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
