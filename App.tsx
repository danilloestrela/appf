
import React, { createContext, useContext, useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AuthState, User } from './types';
import { supabase, getUserProfile } from './services/supabase';
import { MOCK_USERS } from './services/mockData';

// Pages imports
import Home from './pages/Home';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Legal from './pages/Legal';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Benefits from './pages/Benefits';
import Transparency from './pages/Transparency';
import Institutional from './pages/Institutional';
import Setup from './pages/Setup';

// --- Auth Context ---
interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  loginDemo: (role: 'admin' | 'judiciary' | 'member') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    // Check active sessions and sets the user
    const checkUser = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
            const { data: profile } = await getUserProfile(session.user.id);
            if (profile) {
                const user: User = {
                    id: session.user.id,
                    name: profile.name,
                    email: profile.email,
                    role: profile.role || 'member',
                    cpf: profile.cpf || '',
                    status: profile.status || 'pending',
                    registrationDate: profile.created_at,
                    avatarUrl: `https://ui-avatars.com/api/?name=${profile.name}&background=1e3a8a&color=fff`
                };
                setState({ user, isAuthenticated: true, isLoading: false });
                return;
            }
        }
        setState({ user: null, isAuthenticated: false, isLoading: false });
    };

    checkUser();

    // Listen for changes on auth state (login, sign out, etc.)
    const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (session?.user) {
             const { data: profile } = await getUserProfile(session.user.id);
             if (profile) {
                const user: User = {
                    id: session.user.id,
                    name: profile.name,
                    email: profile.email,
                    role: profile.role || 'member',
                    cpf: profile.cpf || '',
                    status: profile.status || 'pending',
                    registrationDate: profile.created_at,
                    avatarUrl: `https://ui-avatars.com/api/?name=${profile.name}&background=1e3a8a&color=fff`
                };
                setState({ user, isAuthenticated: true, isLoading: false });
             }
        } else {
            setState({ user: null, isAuthenticated: false, isLoading: false });
        }
    });

    return () => {
        listener.subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    setState(prev => ({ ...prev, isLoading: true }));
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    
    if (error) {
        setState(prev => ({ ...prev, isLoading: false }));
        throw error;
    }
  };

  const loginDemo = (role: 'admin' | 'judiciary' | 'member') => {
      // Logic handled in Login.tsx directly or here if we wanted to mock session
      // Since user requested REAL users, this is deprecated but kept for compatibility
      setState({ user: MOCK_USERS[role], isAuthenticated: true, isLoading: false });
  }

  const register = async (formData: any) => {
     // 1. Sign up auth user
     const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
            data: {
                name: formData.name
            }
        }
     });

     if (authError) throw authError;

     // 2. Create profile entry
     if (authData.user) {
        const { error: profileError } = await supabase
            .from('profiles')
            .insert([
                { 
                    id: authData.user.id,
                    name: formData.name,
                    email: formData.email,
                    cpf: formData.cpf,
                    role: 'member', // Default role
                    status: 'pending' // Default status
                }
            ]);
        
        if (profileError) throw profileError;
     }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setState({ user: null, isAuthenticated: false, isLoading: false });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, loginDemo }}>
      {children}
    </AuthContext.Provider>
  );
};

// --- Protected Route ---
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/noticias" element={<News />} />
            <Route path="/noticias/:id" element={<NewsDetail />} />
            <Route path="/juridico" element={<Legal />} />
            <Route path="/beneficios" element={<Benefits />} />
            <Route path="/transparencia" element={<Transparency />} />
            <Route path="/institucional" element={<Institutional />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cadastro" element={<Register />} />
            <Route path="/setup" element={<Setup />} />
            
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
