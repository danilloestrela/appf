
import React, { useState, useEffect } from 'react';
import { Search, MapPin, Tag, ExternalLink, ShoppingBag, GraduationCap, HeartPulse, Coffee } from 'lucide-react';
import { Benefit } from '../types';
import { supabase } from '../services/supabase';
import { MOCK_BENEFITS } from '../services/mockData';

const CATEGORIES = ['Todas', 'Saúde', 'Educação', 'Lazer', 'Serviços', 'Gastronomia'];

const Benefits: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBenefits = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('benefits').select('*');
      
      if (data && data.length > 0) {
        const mapped: Benefit[] = data.map((b: any) => ({
          id: b.id,
          name: b.name,
          category: b.category,
          discount: b.discount,
          description: b.description,
          location: b.location,
          imageUrl: b.image_url,
          link: b.link
        }));
        setBenefits(mapped);
      } else {
        setBenefits(MOCK_BENEFITS);
      }
      setLoading(false);
    };
    fetchBenefits();
  }, []);

  const filteredBenefits = benefits.filter(benefit => {
    const matchesSearch = benefit.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          benefit.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todas' || benefit.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Saúde': return <HeartPulse size={16} />;
      case 'Educação': return <GraduationCap size={16} />;
      case 'Gastronomia': return <Coffee size={16} />;
      case 'Lazer': return <ShoppingBag size={16} />;
      default: return <Tag size={16} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-pf-dark mb-4">Clube de Vantagens</h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Economize em produtos e serviços com os parceiros exclusivos da APPF.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-pf-blue focus:border-pf-blue sm:text-sm"
                placeholder="Busque por parceiro ou serviço..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex overflow-x-auto pb-2 md:pb-0 gap-2 no-scrollbar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === cat 
                      ? 'bg-pf-blue text-white shadow-md' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        {loading ? (
            <div className="text-center py-20 text-gray-500">Carregando benefícios...</div>
        ) : filteredBenefits.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            Nenhum benefício encontrado com os filtros atuais.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBenefits.map(benefit => (
              <div key={benefit.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden group">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={benefit.imageUrl} 
                    alt={benefit.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-pf-dark flex items-center shadow-sm">
                    <span className="mr-1 text-pf-gold">{getCategoryIcon(benefit.category)}</span>
                    {benefit.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{benefit.name}</h3>
                  </div>
                  
                  <div className="flex items-center text-pf-blue font-bold text-lg mb-3">
                    <Tag size={18} className="mr-2" />
                    {benefit.discount}
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {benefit.description}
                  </p>

                  <div className="flex items-center text-gray-500 text-xs mb-6">
                    <MapPin size={14} className="mr-1" />
                    {benefit.location}
                  </div>

                  <a 
                    href={benefit.link || '#'}
                    onClick={(e) => !benefit.link && e.preventDefault()}
                    className="block w-full text-center bg-gray-50 hover:bg-pf-gold hover:text-white text-gray-700 font-semibold py-3 rounded-lg transition-colors flex items-center justify-center group-hover:bg-pf-blue group-hover:text-white"
                  >
                    Utilizar Benefício <ExternalLink size={16} className="ml-2" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Benefits;