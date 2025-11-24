import React, { useState, useEffect } from 'react';
import { MOCK_PROCESSES } from '../services/mockData';
import { Scale, FileSearch, Lock } from 'lucide-react';
import { useAuth } from '../App';
import { Link } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { LegalProcess } from '../types';

const Legal: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [processes, setProcesses] = useState<LegalProcess[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const fetchProcesses = async () => {
          setLoading(true);
          const { data, error } = await supabase.from('legal_processes').select('*');
          
          if (data && data.length > 0) {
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
          } else {
              setProcesses(MOCK_PROCESSES);
          }
          setLoading(false);
      }
      fetchProcesses();
  }, []);

  // Filter processes based on visibility
  const visibleProcesses = processes.filter(p => p.isPublic || isAuthenticated);

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-4 mb-10">
            <div className="p-3 bg-pf-blue rounded-full">
                <Scale className="text-white h-8 w-8" />
            </div>
            <div>
                <h1 className="text-3xl font-bold text-pf-dark">Departamento Jurídico</h1>
                <p className="text-gray-500">Acompanhamento processual de interesse da categoria</p>
            </div>
        </div>

        {!isAuthenticated && (
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-8 rounded-r-md">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <Lock className="h-5 w-5 text-amber-600" aria-hidden="true" />
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-amber-700">
                            Alguns processos são restritos a associados. <Link to="/login" className="font-medium underline hover:text-amber-800">Faça login</Link> para ver a lista completa.
                        </p>
                    </div>
                </div>
            </div>
        )}

        {loading ? <div className="text-center">Carregando processos...</div> : (
        <div className="space-y-6">
          {visibleProcesses.map((proc) => (
            <div key={proc.id} className="border border-gray-200 rounded-lg p-6 hover:border-pf-blue transition-colors shadow-sm">
                <div className="flex justify-between items-start mb-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Nº {proc.number}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        proc.status === 'Em Andamento' ? 'bg-green-100 text-green-800' :
                        proc.status === 'Concluído' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                    }`}>
                        {proc.status}
                    </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{proc.title}</h3>
                <p className="text-gray-600 mb-4">{proc.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 border-t pt-4">
                    <span>Última atualização: {new Date(proc.lastUpdate).toLocaleDateString()}</span>
                    <button className="flex items-center text-pf-blue hover:text-blue-800 font-medium">
                        <FileSearch size={16} className="mr-1" /> Detalhes
                    </button>
                </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </div>
  );
};

export default Legal;