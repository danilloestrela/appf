
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, Share2 } from 'lucide-react';
import { supabase } from '../services/supabase';
import { MOCK_NEWS } from '../services/mockData';
import { NewsItem } from '../types';

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [newsItem, setNewsItem] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewsItem = async () => {
      if (!id) return;
      setLoading(true);

      // 1. Try fetching from Supabase
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('id', id)
        .single();

      if (data && !error) {
        setNewsItem({
          id: data.id,
          title: data.title,
          summary: data.summary,
          content: data.content,
          date: data.date,
          imageUrl: data.image_url,
          category: data.category
        });
      } else {
        // 2. Fallback to Mock Data
        const mockItem = MOCK_NEWS.find(n => n.id === id);
        if (mockItem) {
          setNewsItem(mockItem);
        }
      }
      setLoading(false);
    };

    fetchNewsItem();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Carregando notícia...</div>;
  }

  if (!newsItem) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Notícia não encontrada</h2>
        <Link to="/noticias" className="text-pf-blue hover:underline">Voltar para notícias</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero Image */}
      <div className="w-full h-64 md:h-96 relative">
        <img 
          src={newsItem.imageUrl} 
          alt={newsItem.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white max-w-7xl mx-auto">
          <div className="flex items-center space-x-4 mb-3 text-sm font-medium">
             <span className="bg-pf-gold text-pf-dark px-3 py-1 rounded-full uppercase text-xs font-bold tracking-wider">{newsItem.category}</span>
             <span className="flex items-center"><Calendar size={14} className="mr-1"/> {new Date(newsItem.date).toLocaleDateString()}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight shadow-sm">{newsItem.title}</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
            {/* Summary */}
            <p className="text-xl text-gray-600 font-medium italic mb-8 border-l-4 border-pf-blue pl-4">
                {newsItem.summary}
            </p>

            {/* Content */}
            <div className="prose prose-lg text-gray-800 max-w-none whitespace-pre-line mb-10">
                {newsItem.content}
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-100 pt-8 flex justify-between items-center">
                <Link to="/noticias" className="flex items-center text-pf-blue font-bold hover:text-blue-800 transition-colors">
                    <ArrowLeft size={20} className="mr-2" />
                    Voltar para lista
                </Link>

                <button 
                  onClick={() => alert('Link copiado para a área de transferência!')}
                  className="flex items-center text-gray-500 hover:text-pf-gold transition-colors"
                >
                    <Share2 size={20} className="mr-2" />
                    <span className="text-sm">Compartilhar</span>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetail;
