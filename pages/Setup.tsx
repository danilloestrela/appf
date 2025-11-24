
import React, { useState } from 'react';
import { supabase } from '../services/supabase';
import { Shield, CheckCircle, XCircle, Loader, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

const USERS_TO_CREATE = [
  {
    email: 'admin@appf.pb.br',
    password: '123456', // Senha simples para teste
    name: 'Administrador do Sistema',
    role: 'admin',
    cpf: '000.000.000-01',
    status: 'active'
  },
  {
    email: 'juridico@appf.pb.br',
    password: '123456',
    name: 'Diretor Jurídico',
    role: 'judiciary',
    cpf: '000.000.000-02',
    status: 'active'
  },
  {
    email: 'agente@appf.pb.br',
    password: '123456',
    name: 'Agente Silva (Associado)',
    role: 'member',
    cpf: '000.000.000-03',
    status: 'active'
  }
];

const Setup: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);

  const addLog = (msg: string) => setLogs(prev => [...prev, msg]);

  const createUsers = async () => {
    setLoading(true);
    setLogs([]);
    setCompleted(false);

    addLog("Iniciando criação de usuários...");

    try {
      // Ensure we are logged out before starting to avoid session conflicts
      await supabase.auth.signOut();

      for (const user of USERS_TO_CREATE) {
        addLog(`Criando usuário: ${user.role.toUpperCase()} (${user.email})...`);

        // 1. Register in Auth
        const { data: authData, error: authError } = await supabase.auth.signUp({
          email: user.email,
          password: user.password,
          options: {
            data: { name: user.name }
          }
        });

        if (authError) {
          addLog(`❌ Erro Auth [${user.email}]: ${authError.message}`);
          // If user already exists, we try to update the profile anyway if we can find the ID
          continue; 
        }

        if (authData.user) {
          addLog(`✅ Auth criado. ID: ${authData.user.id}`);
          
          // 2. Insert/Update into Public Profiles
          // We use upsert to ensure if the row exists it gets updated with the correct role
          const { error: profileError } = await supabase.from('profiles').upsert({
            id: authData.user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            cpf: user.cpf,
            status: user.status,
            created_at: new Date()
          });

          if (profileError) {
             addLog(`❌ Erro Profile [${user.email}]: ${profileError.message}`);
          } else {
             addLog(`✅ Perfil configurado como '${user.role}'`);
          }

          // 3. Sign Out immediately so we can create the next one
          await supabase.auth.signOut();
        }
      }

      addLog("------------------------------------------------");
      addLog("PROCESSO CONCLUÍDO!");
      addLog("Agora você pode fazer login com os emails e a senha '123456'");
      setCompleted(true);

    } catch (e: any) {
      addLog(`Erro crítico: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-pf-dark p-6 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
             <Shield className="text-pf-gold h-8 w-8" />
             <h1 className="text-xl font-bold">Configuração de Banco de Dados</h1>
          </div>
          <Database size={24} className="text-gray-400"/>
        </div>

        <div className="p-8">
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
             <h3 className="font-bold text-pf-blue mb-2">Instruções</h3>
             <p className="text-sm text-gray-700">
               Esta ferramenta irá criar 3 usuários reais no seu projeto Supabase para testes de permissão.
               Certifique-se de que a tabela <code>profiles</code> existe no seu banco de dados.
             </p>
             <ul className="list-disc list-inside mt-2 text-sm text-gray-600">
                <li><b>Admin:</b> admin@appf.pb.br</li>
                <li><b>Jurídico:</b> juridico@appf.pb.br</li>
                <li><b>Associado:</b> agente@appf.pb.br</li>
             </ul>
             <p className="text-sm font-bold mt-2">Senha padrão para todos: 123456</p>
          </div>

          <div className="flex justify-center mb-8">
            <button
                onClick={createUsers}
                disabled={loading}
                className={`flex items-center px-8 py-3 rounded-lg font-bold text-white shadow-md transition-all ${
                    loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-pf-gold hover:bg-yellow-600 transform hover:scale-105'
                }`}
            >
                {loading ? (
                    <><Loader className="animate-spin mr-2"/> Processando...</>
                ) : (
                    <><Database className="mr-2"/> Gerar Usuários de Teste</>
                )}
            </button>
          </div>

          {logs.length > 0 && (
            <div className="bg-gray-900 rounded-lg p-4 font-mono text-xs md:text-sm text-green-400 h-64 overflow-y-auto border border-gray-700 shadow-inner">
                {logs.map((log, i) => (
                    <div key={i} className="mb-1 border-b border-gray-800 pb-1 last:border-0">
                        <span className="opacity-50 mr-2">{new Date().toLocaleTimeString()}</span>
                        {log.includes('❌') ? <span className="text-red-400">{log}</span> : log}
                    </div>
                ))}
            </div>
          )}

          {completed && (
             <div className="mt-6 text-center animate-fade-in">
                <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full mb-3">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Tudo pronto!</h3>
                <Link to="/login" className="text-pf-blue font-bold hover:underline">Ir para Login</Link>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Setup;
