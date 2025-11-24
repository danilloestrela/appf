import React, { createContext, useContext, useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AuthState, User } from './types';
import { MOCK_USER } from './services/mockData';

// Pages imports (defined in same file for simplicity in this structure, usually separate)
import Home from './pages/Home';
import News from './pages/News';
import Legal from './pages/Legal';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';

// --- Auth Context ---
interface AuthContextType extends AuthState {
  login: (email: string) => Promise<void>;
  logout: () => void;
  register: (data: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    // Check local storage for persisted session
    const storedUser = localStorage.getItem('appf_user');
    if (storedUser) {
      setState({
        user: JSON.parse(storedUser),
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
      setState(s => ({ ...s, isLoading: false }));
    }
  }, []);

  const login = async (email: string) => {
    // Simulate API call
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        // In a real app, validate credentials here. 
        // For demo, we just log in the mock user.
        const user = { ...MOCK_USER, email }; 
        localStorage.setItem('appf_user', JSON.stringify(user));
        setState({
          user,
          isAuthenticated: true,
          isLoading: false
        });
        resolve();
      }, 1000);
    });
  };

  const register = async (data: any) => {
     return new Promise<void>((resolve) => {
      setTimeout(() => {
        const newUser: User = {
            id: 'u_' + Date.now(),
            name: data.name,
            email: data.email,
            role: 'member',
            cpf: data.cpf,
            status: 'pending', // Requires approval typically
            registrationDate: new Date().toISOString().split('T')[0]
        };
        // Auto login for demo
        localStorage.setItem('appf_user', JSON.stringify(newUser));
        setState({
            user: newUser,
            isAuthenticated: true,
            isLoading: false
        });
        resolve();
      }, 1500);
    });
  };

  const logout = () => {
    localStorage.removeItem('appf_user');
    setState({
      user: null,
      isAuthenticated: false,
      isLoading: false
    });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

// --- Protected Route Component ---
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <div className="flex h-screen items-center justify-center">Carregando...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

// --- Main App ---
const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/noticias" element={<News />} />
            <Route path="/juridico" element={<Legal />} />
            <Route path="/institucional" element={<div className="p-20 text-center text-gray-500">Página Institucional (Sobre Nós)</div>} />
            
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Register />} />
            
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
};

export default App;