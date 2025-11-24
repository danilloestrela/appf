
import React, { useState, useEffect } from 'react';
import { Shield, Target, Heart, History, Award } from 'lucide-react';
import { supabase } from '../services/supabase';

// Default content in case database is empty
const DEFAULT_CONTENT = {
  history: `A Associação dos Agentes, Escrivães e Papiloscopistas da Polícia Federal na Paraíba (APPF-PB) foi fundada em 1998 com o objetivo de unir e fortalecer a categoria no estado. 

Desde então, temos atuado incansavelmente na defesa dos direitos de nossos associados, promovendo ações judiciais, garantindo benefícios exclusivos e fomentando a integração através de eventos sociais e esportivos.

Nossa sede está localizada em João Pessoa, oferecendo estrutura de lazer e apoio administrativo para todos os filiados.`,
  mission: 'Representar e defender os interesses dos servidores da Polícia Federal na Paraíba, promovendo a valorização profissional, o bem-estar social e a integração da categoria.',
  values: 'Ética, Transparência, Compromisso com o Associado, Solidariedade e Defesa do Estado Democrático de Direito.'
};

const Institutional: React.FC = () => {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const { data, error } = await supabase.from('site_content').select('*');
        
        if (data && data.length > 0) {
          const newContent = { ...DEFAULT_CONTENT };
          data.forEach((item: any) => {
            if (item.section_key === 'history') newContent.history = item.content;
            if (item.section_key === 'mission') newContent.mission = item.content;
            if (item.section_key === 'values') newContent.values = item.content;
          });
          setContent(newContent);
        }
      } catch (err) {
        console.error("Error fetching site content", err);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) return <div className="p-20 text-center text-gray-500">Carregando informações...</div>;

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner */}
      <div className="bg-pf-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="h-16 w-16 mx-auto text-pf-gold mb-6" />
          <h1 className="text-4xl font-bold mb-4">A Associação</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Conheça nossa história e os princípios que norteiam nossa atuação em defesa da Polícia Federal na Paraíba.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* History Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 bg-amber-100 rounded-lg">
                <History className="h-6 w-6 text-pf-gold" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Nossa História</h2>
            </div>
            <div className="prose text-gray-600 leading-relaxed whitespace-pre-line">
              {content.history}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-pf-gold transform rotate-3 rounded-2xl opacity-20"></div>
            <img 
              src="https://picsum.photos/800/600?random=history" 
              alt="Sede da APPF" 
              className="relative rounded-2xl shadow-xl w-full object-cover"
            />
          </div>
        </div>

        {/* Mission & Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Target className="h-6 w-6 text-pf-blue" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Missão</h3>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              {content.mission}
            </p>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <Heart className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Valores</h3>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed">
              {content.values}
            </p>
          </div>
        </div>

        {/* Diretoria Mock */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Diretoria Executiva (2024-2026)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Ricardo Santos', role: 'Presidente' },
              { name: 'Ana Oliveira', role: 'Vice-Presidente' },
              { name: 'Carlos Lima', role: 'Diretor Financeiro' },
              { name: 'Fernanda Costa', role: 'Diretora Jurídica' },
            ].map((member, idx) => (
              <div key={idx} className="text-center group">
                <div className="w-32 h-32 mx-auto bg-gray-200 rounded-full mb-4 overflow-hidden border-4 border-white shadow-lg group-hover:border-pf-gold transition-colors">
                  <img src={`https://picsum.photos/200/200?random=${idx + 20}`} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                <p className="text-pf-blue font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Institutional;
