
import React, { useState, useEffect } from 'react';
import { FileText, Download, Lock, Calendar, FileCheck, DollarSign } from 'lucide-react';
import { useAuth } from '../App';
import { Link } from 'react-router-dom';
import { TransparencyDoc } from '../types';
import { supabase } from '../services/supabase';
import { MOCK_DOCS } from '../services/mockData';

const Transparency: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'Todos' | 'Financeiro' | 'Atas' | 'Estatuto' | 'Administrativo'>('Todos');
  const [documents, setDocuments] = useState<TransparencyDoc[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocs = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('documents').select('*').order('date', { ascending: false });
      
      if (data && data.length > 0) {
        const mapped: TransparencyDoc[] = data.map((d: any) => ({
          id: d.id,
          title: d.title,
          type: d.type,
          date: d.date,
          size: d.size,
          isPublic: d.is_public,
          url: d.url
        }));
        setDocuments(mapped);
      } else {
        setDocuments(MOCK_DOCS);
      }
      setLoading(false);
    };
    fetchDocs();
  }, []);

  const filteredDocs = documents.filter(doc => activeTab === 'Todos' || doc.type === activeTab);

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12 border-b border-gray-200 pb-8">
            <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-green-100 rounded-lg">
                    <FileCheck className="h-8 w-8 text-green-700" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Portal da Transparência</h1>
            </div>
            <p className="text-gray-600 text-lg">
                Acesso aos documentos institucionais, prestações de contas e registros oficiais da associação, garantindo a lisura e a publicidade de nossos atos.
            </p>
        </div>

        {/* Warning for non-logged users */}
        {!isAuthenticated && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start mb-8">
                <Lock className="text-amber-500 mt-1 mr-3 flex-shrink-0" />
                <div>
                    <h4 className="font-bold text-amber-800">Acesso Restrito</h4>
                    <p className="text-sm text-amber-700 mt-1">
                        Alguns documentos, como balancetes financeiros e atas de reuniões, são exclusivos para associados. 
                        <Link to="/login" className="font-bold underline ml-1 hover:text-amber-900">Faça login</Link> para visualizar todo o conteúdo.
                    </p>
                </div>
            </div>
        )}

        {/* Tabs */}
        <div className="flex space-x-2 mb-6 border-b border-gray-100 overflow-x-auto">
            {['Todos', 'Estatuto', 'Financeiro', 'Atas', 'Administrativo'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`pb-3 px-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                        activeTab === tab 
                        ? 'border-pf-blue text-pf-blue' 
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                >
                    {tab === 'Todos' ? 'Todos os Documentos' : tab}
                </button>
            ))}
        </div>

        {/* Documents List */}
        {loading ? (
             <div className="text-center py-10">Carregando documentos...</div>
        ) : (
        <div className="space-y-4">
            {filteredDocs.length === 0 && <div className="text-center text-gray-500 py-8">Nenhum documento encontrado nesta categoria.</div>}
            {filteredDocs.map((doc) => {
                const isLocked = !doc.isPublic && !isAuthenticated;
                
                return (
                    <div key={doc.id} className={`border rounded-lg p-5 flex items-center justify-between transition-colors ${isLocked ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200 hover:border-pf-blue hover:shadow-sm'}`}>
                        <div className="flex items-center space-x-4">
                            <div className={`p-3 rounded-lg ${doc.type === 'Financeiro' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                                {doc.type === 'Financeiro' ? <DollarSign size={24} /> : <FileText size={24} />}
                            </div>
                            <div>
                                <div className="flex items-center space-x-2">
                                    <h3 className={`font-semibold ${isLocked ? 'text-gray-500' : 'text-gray-900'}`}>{doc.title}</h3>
                                    {!doc.isPublic && (
                                        <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center">
                                            <Lock size={10} className="mr-1" /> Restrito
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center text-xs text-gray-500 mt-1 space-x-3">
                                    <span className="flex items-center"><Calendar size={12} className="mr-1" /> {new Date(doc.date).toLocaleDateString()}</span>
                                    <span>{doc.size}</span>
                                    <span>• {doc.type}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            {isLocked ? (
                                <button disabled className="p-2 text-gray-300 cursor-not-allowed" title="Faça login para baixar">
                                    <Lock size={20} />
                                </button>
                            ) : (
                                <a 
                                    href={doc.url || '#'} 
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center text-pf-blue font-semibold text-sm hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors"
                                >
                                    <Download size={18} className="mr-2" /> Baixar
                                </a>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
        )}
      </div>
    </div>
  );
};

export default Transparency;