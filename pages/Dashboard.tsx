import React from 'react';
import { useAuth } from '../App';
import { User as UserIcon, Shield, Download, CreditCard, Settings, FileText } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Painel do Associado</h1>
          <p className="text-gray-500">Bem-vindo, {user.name}.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column - ID Card & Profile */}
            <div className="lg:col-span-1 space-y-6">
                {/* Virtual ID Card */}
                <div className="bg-gradient-to-br from-pf-blue to-slate-900 rounded-2xl p-6 shadow-xl text-white relative overflow-hidden aspect-[1.58/1]">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <Shield size={120} />
                    </div>
                    
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div className="flex justify-between items-start">
                             <div className="flex items-center space-x-2">
                                <Shield className="text-pf-gold h-8 w-8" />
                                <span className="font-bold text-lg tracking-widest">APPF-PB</span>
                            </div>
                            <span className="bg-green-500 text-xs px-2 py-1 rounded text-white font-bold uppercase tracking-wide">
                                {user.status === 'active' ? 'Ativo' : 'Pendente'}
                            </span>
                        </div>

                        <div className="flex items-end space-x-4 mt-4">
                            <div className="w-20 h-24 bg-gray-300 rounded overflow-hidden border-2 border-white/30">
                                <img src={user.avatarUrl} alt="User" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs text-gray-400 uppercase">Nome</p>
                                <p className="font-bold text-lg leading-tight mb-2">{user.name}</p>
                                
                                <p className="text-xs text-gray-400 uppercase">CPF</p>
                                <p className="font-mono text-sm">{user.cpf}</p>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-white/20 flex justify-between items-end">
                            <div>
                                <p className="text-[10px] text-gray-400 uppercase">Membro desde</p>
                                <p className="text-sm">{new Date(user.registrationDate).toLocaleDateString()}</p>
                            </div>
                            <p className="text-pf-gold text-xs font-bold">CARTEIRA DIGITAL</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-4">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center"><Settings size={18} className="mr-2"/> Minha Conta</h3>
                    <ul className="space-y-2">
                        <li><button className="w-full text-left text-sm text-gray-600 hover:text-pf-blue hover:bg-blue-50 p-2 rounded">Atualizar Dados Cadastrais</button></li>
                        <li><button className="w-full text-left text-sm text-gray-600 hover:text-pf-blue hover:bg-blue-50 p-2 rounded">Alterar Senha</button></li>
                        <li><button className="w-full text-left text-sm text-gray-600 hover:text-pf-blue hover:bg-blue-50 p-2 rounded">Histórico de Pagamentos</button></li>
                    </ul>
                </div>
            </div>

            {/* Right Column - Actions & Info */}
            <div className="lg:col-span-2 space-y-6">
                
                {/* Status Alert */}
                {user.status === 'active' ? (
                     <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start">
                        <div className="flex-shrink-0">
                            <Shield className="h-5 w-5 text-green-400" />
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-green-800">Associação Regular</h3>
                            <div className="mt-1 text-sm text-green-700">
                                <p>Sua contribuição mensal está em dia. Você tem acesso total a todos os benefícios.</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="text-yellow-800">Seu cadastro está em análise ou pendente.</p>
                    </div>
                )}

                {/* Quick Actions Grid */}
                <h3 className="font-bold text-gray-800 text-lg">Acesso Rápido</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-pf-blue transition-colors cursor-pointer group">
                        <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-pf-blue transition-colors">
                            <FileText className="text-pf-blue group-hover:text-white transition-colors" />
                        </div>
                        <h4 className="font-bold text-gray-900">Meus Processos</h4>
                        <p className="text-sm text-gray-500 mt-1">Acompanhe as ações judiciais vinculadas ao seu nome.</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-pf-blue transition-colors cursor-pointer group">
                        <div className="bg-amber-50 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-pf-gold transition-colors">
                            <CreditCard className="text-pf-gold group-hover:text-white transition-colors" />
                        </div>
                        <h4 className="font-bold text-gray-900">Clube de Vantagens</h4>
                        <p className="text-sm text-gray-500 mt-1">Gere vouchers de desconto para parceiros.</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-pf-blue transition-colors cursor-pointer group">
                        <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-slate-700 transition-colors">
                            <Download className="text-slate-600 group-hover:text-white transition-colors" />
                        </div>
                        <h4 className="font-bold text-gray-900">Declaração de IR</h4>
                        <p className="text-sm text-gray-500 mt-1">Baixe seu informe de pagamentos para o Imposto de Renda.</p>
                    </div>
                </div>

                {/* Recent Notifications */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                    <h3 className="font-bold text-gray-800 mb-4">Avisos Importantes</h3>
                    <ul className="divide-y divide-gray-100">
                        <li className="py-3">
                            <p className="text-sm font-medium text-gray-900">Votação Eletrônica Aberta</p>
                            <p className="text-xs text-gray-500">Encerra em 2 dias. Participe da escolha da nova diretoria.</p>
                        </li>
                        <li className="py-3">
                            <p className="text-sm font-medium text-gray-900">Atualização de Cadastro</p>
                            <p className="text-xs text-gray-500">Por favor, atualize seu comprovante de residência.</p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;