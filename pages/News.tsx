
import React, { useState, useEffect } from 'react';
import { MOCK_NEWS } from '../services/mockData';
import { Calendar, Tag } from 'lucide-react';
import { supabase } from '../services/supabase';
import { NewsItem } from '../types';
import { Link } from 'react-router-dom';

const News: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
        setLoading(true);
        // Map Supabase columns to our NewsItem type
        const { data, error } = await supabase.from('news').select('*').order('date', { ascending: false });
        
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
            setNews(mappedNews);
        } else {
            // Fallback if table is empty or error (demo mode)
            setNews(MOCK_NEWS);
        }
        setLoading(false);
    };

    fetchNews();
  }, []);

  if (loading) return <div className="p-20 text-center">Carregando notícias...</div>;

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-pf-dark mb-4">Notícias e Comunicados</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Fique por dentro de tudo o que acontece na sua associação e na carreira.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {news.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row hover:shadow-md transition-shadow">
              <div className="md:w-2/5 h-48 md:h-auto overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-4 mb-3 text-xs text-gray-500">
                    <span className="flex items-center"><Calendar size={12} className="mr-1"/> {new Date(item.date).toLocaleDateString()}</span>
                    <span className="flex items-center text-pf-blue font-medium"><Tag size={12} className="mr-1"/> {item.category}</span>
                  </div>
                  <Link to={`/noticias/${item.id}`} className="block">
                    <h2 className="text-xl font-bold text-pf-dark mb-2 leading-tight hover:text-pf-blue cursor-pointer">{item.title}</h2>
                  </Link>
                  <p className="text-gray-600 text-sm line-clamp-3">{item.content}</p>
                </div>
                <div className="mt-4">
                    <Link to={`/noticias/${item.id}`} className="text-pf-gold text-sm font-bold hover:text-amber-700 transition-colors">
                        Ler matéria completa
                    </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;
