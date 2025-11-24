
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scale, Users, FileText, ChevronRight } from 'lucide-react';
import { MOCK_NEWS } from '../services/mockData';
import { supabase } from '../services/supabase';
import { NewsItem } from '../types';

const Home: React.FC = () => {
  const [recentNews, setRecentNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentNews = async () => {
      try {
        const { data, error } = await supabase
          .from('news')
          .select('*')
          .order('date', { ascending: false })
          .limit(3);

        if (data && data.length > 0) {
          const mappedNews: NewsItem[] = data.map((item: any) => ({
            id: item.id,
            title: item.title,
            summary: item.summary,
            content: item.content,
            date: item.date,
            imageUrl: item.image_url,
            category: item.category
          }));
          setRecentNews(mappedNews);
        } else {
          setRecentNews(MOCK_NEWS.slice(0, 3));
        }
      } catch (err) {
        console.error("Error fetching news:", err);
        setRecentNews(MOCK_NEWS.slice(0, 3));
      } finally {
        setLoading(false);
      }
    };

    fetchRecentNews();
  }, []);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <div className="relative bg-pf-dark text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://picsum.photos/1920/1080?grayscale" 
            alt="Background PF" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          <span className="text-pf-gold font-bold tracking-widest uppercase mb-4 text-sm animate-fade-in">Associação Oficial</span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight max-w-4xl">
            Unidos pela valorização da <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pf-gold to-yellow-300">Polícia Federal na Paraíba</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Defendendo os direitos e promovendo a integração dos Agentes, Escrivães e Papiloscopistas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/cadastro" className="bg-pf-gold text-pf-dark hover:bg-white hover:text-pf-dark px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg transform hover:-translate-y-1">
              Torne-se Associado
            </Link>
            <Link to="/juridico" className="border border-gray-400 hover:border-white text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:bg-white/10">
              Processos Jurídicos
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats/Features */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-slate-50">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Scale className="text-pf-blue h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-pf-dark mb-3">Assessoria Jurídica</h3>
              <p className="text-gray-600 mb-4">Suporte legal especializado para questões administrativas e judiciais da categoria.</p>
              <Link to="/juridico" className="text-pf-blue font-semibold flex items-center hover:underline">
                Saiba mais <ChevronRight size={16} />
              </Link>
            </div>

            <div className="p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-slate-50">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-6">
                <Users className="text-pf-gold h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-pf-dark mb-3">Clube de Benefícios</h3>
              <p className="text-gray-600 mb-4">Descontos exclusivos em escolas, academias, farmácias e serviços em toda Paraíba.</p>
              <Link to="/noticias" className="text-pf-gold font-semibold flex items-center hover:underline">
                Ver convênios <ChevronRight size={16} />
              </Link>
            </div>

            <div className="p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-slate-50">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <FileText className="text-green-600 h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-pf-dark mb-3">Transparência</h3>
              <p className="text-gray-600 mb-4">Acesso total às prestações de contas, atas de assembleias e estatuto da associação.</p>
              <Link to="/institucional" className="text-green-700 font-semibold flex items-center hover:underline">
                Acessar documentos <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Featured News Section */}
      <div className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-pf-gold font-bold uppercase text-sm tracking-wider">Atualizações</span>
              <h2 className="text-3xl font-bold text-pf-dark mt-1">Notícias Recentes</h2>
            </div>
            <Link to="/noticias" className="hidden md:flex items-center text-pf-blue font-semibold hover:text-blue-700">
              Ver todas <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          {loading ? (
             <div className="text-center py-10 text-gray-500">Carregando notícias...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {recentNews.map((news) => (
                <div key={news.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    <div className="relative h-48 overflow-hidden">
                    <img 
                        src={news.imageUrl} 
                        alt={news.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-pf-blue text-white text-xs font-bold px-3 py-1 rounded-full">
                        {news.category}
                    </div>
                    </div>
                    <div className="p-6">
                    <span className="text-gray-400 text-xs font-medium mb-2 block">{new Date(news.date).toLocaleDateString()}</span>
                    <h3 className="text-xl font-bold text-pf-dark mb-3 leading-snug group-hover:text-pf-blue transition-colors">
                        {news.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                        {news.summary}
                    </p>
                    <Link to={`/noticias/${news.id}`} className="text-pf-gold font-semibold text-sm hover:underline">Ler mais</Link>
                    </div>
                </div>
                ))}
            </div>
          )}

          <div className="mt-8 md:hidden text-center">
             <Link to="/noticias" className="inline-flex items-center text-pf-blue font-semibold hover:text-blue-700">
              Ver todas as notícias <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Social Media Integration Mock */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-pf-dark mb-8">Acompanhe no Instagram @appf.pb</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1,2,3,4].map(i => (
                    <a key={i} href="#" className="block relative group overflow-hidden rounded-lg aspect-square">
                         <img src={`https://picsum.photos/400/400?random=${i+10}`} className="object-cover w-full h-full group-hover:opacity-90 transition-opacity" alt="Instagram Post" />
                         <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-white font-bold">Ver Post</span>
                         </div>
                    </a>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
