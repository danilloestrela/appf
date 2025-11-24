
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X, Facebook, Twitter, Instagram, User as UserIcon, LogOut } from 'lucide-react';
import { useAuth } from '../App';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-pf-gold font-semibold' : 'text-gray-300 hover:text-white';

  return (
    <nav className="bg-pf-dark text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-pf-gold p-2 rounded-full group-hover:bg-yellow-500 transition-colors">
                <Shield className="h-8 w-8 text-pf-dark" />
            </div>
            <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wide leading-none">APPF</span>
                <span className="text-xs text-gray-400 font-light tracking-wider">PARAÍBA</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:block">
            <div className="ml-10 flex items-baseline space-x-6">
              <Link to="/" className={`px-2 py-2 rounded-md text-sm transition-colors ${isActive('/')}`}>Início</Link>
              <Link to="/noticias" className={`px-2 py-2 rounded-md text-sm transition-colors ${isActive('/noticias')}`}>Notícias</Link>
              <Link to="/juridico" className={`px-2 py-2 rounded-md text-sm transition-colors ${isActive('/juridico')}`}>Jurídico</Link>
              <Link to="/beneficios" className={`px-2 py-2 rounded-md text-sm transition-colors ${isActive('/beneficios')}`}>Clube de Benefícios</Link>
              <Link to="/transparencia" className={`px-2 py-2 rounded-md text-sm transition-colors ${isActive('/transparencia')}`}>Transparência</Link>
              <Link to="/institucional" className={`px-2 py-2 rounded-md text-sm transition-colors ${isActive('/institucional')}`}>A Associação</Link>
              
              {isAuthenticated ? (
                <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-700">
                    <Link to="/dashboard" className="flex items-center space-x-2 bg-pf-blue hover:bg-blue-800 px-4 py-2 rounded-full transition-colors text-sm font-medium">
                        <UserIcon size={16} />
                        <span>{user?.name.split(' ')[0]}</span>
                    </Link>
                    <button onClick={logout} className="text-gray-400 hover:text-white" title="Sair">
                        <LogOut size={20} />
                    </button>
                </div>
              ) : (
                <Link to="/login" className="bg-pf-gold hover:bg-yellow-500 text-pf-dark px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-md ml-4">
                  Área do Associado
                </Link>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-gray-700">Início</Link>
            <Link to="/noticias" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700">Notícias</Link>
            <Link to="/juridico" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700">Jurídico</Link>
            <Link to="/beneficios" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700">Benefícios</Link>
            <Link to="/transparencia" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700">Transparência</Link>
            <Link to="/institucional" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700">A Associação</Link>
            {isAuthenticated ? (
                <>
                    <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-pf-gold hover:text-white hover:bg-gray-700">Meu Painel</Link>
                    <button onClick={() => { logout(); setIsOpen(false); }} className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-400 hover:text-red-300 hover:bg-gray-700">Sair</button>
                </>
            ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-pf-gold hover:text-white hover:bg-gray-700">Login Associado</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-pf-dark text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-6 w-6 text-pf-gold" />
                <span className="text-lg font-bold">APPF - Paraíba</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Representando e defendendo os interesses dos Agentes, Escrivães e Papiloscopistas da Polícia Federal no estado da Paraíba desde 1998.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4 text-pf-gold">Links Rápidos</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/institucional" className="hover:text-white transition-colors">Sobre Nós</Link></li>
              <li><Link to="/beneficios" className="hover:text-white transition-colors">Clube de Benefícios</Link></li>
              <li><Link to="/transparencia" className="hover:text-white transition-colors">Portal da Transparência</Link></li>
              <li><Link to="/juridico" className="hover:text-white transition-colors">Departamento Jurídico</Link></li>
              <li><Link to="/cadastro" className="hover:text-white transition-colors">Filie-se</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-pf-gold">Contato</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>(83) 3222-0000</li>
              <li>contato@appf-pb.org.br</li>
              <li>Av. Intermares, 100 - João Pessoa / PB</li>
            </ul>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-pf-blue transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-pf-blue transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-pf-blue transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} APPF Paraíba. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
