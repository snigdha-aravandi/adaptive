import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CompetencyGraph from './pages/CompetencyGraph';
import Quiz from './pages/Quiz';
import Progress from './pages/Progress';
import AdminDashboard from './pages/AdminDashboard';
import { LayoutDashboard, Network, Award, LogOut, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="h-screen w-full flex items-center justify-center text-primary font-black animate-pulse">Authenticating Nexus...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
};

const Navigation = () => {
  const { user, logout } = useAuth();
  const isAdmin = user?.email?.toLowerCase() === "admin@system.com";

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 glass-pill px-8 py-4 z-50 flex items-center gap-12 border border-white/5 glow-blue shadow-2xl transition-all hover:px-12 backdrop-blur-2xl">
      <Link to="/" className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2 font-bold text-sm tracking-widest"><LayoutDashboard size={20} /> DASHBOARD</Link>
      <Link to="/knowledge" className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2 font-bold text-sm tracking-widest"><Network size={20} /> MAP</Link>
      <Link to="/progress" className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2 font-bold text-sm tracking-widest"><Award size={20} /> PROGRESS</Link>
      {isAdmin && (
        <Link to="/admin" className="text-blue-500 hover:text-white transition-colors flex items-center gap-2 font-bold text-sm tracking-widest animate-pulse"><ShieldCheck size={20} /> ADMIN</Link>
      )}
      <button onClick={logout} className="text-slate-400 hover:text-locked transition-colors flex items-center gap-2 font-bold text-sm tracking-widest border-l border-white/10 pl-12"><LogOut size={20} /> END SESSION</button>
    </nav>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background relative overflow-x-hidden selection:bg-primary selection:text-white">
          <Toaster 
            position="top-right" 
            toastOptions={{ 
              style: { 
                background: '#1e293b', 
                color: '#fff', 
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px'
              } 
            }} 
          />
          
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<ProtectedRoute><Navigation /><Dashboard /></ProtectedRoute>} />
            <Route path="/knowledge" element={<ProtectedRoute><Navigation /><CompetencyGraph /></ProtectedRoute>} />
            <Route path="/progress" element={<ProtectedRoute><Navigation /><Progress /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><Navigation /><AdminDashboard /></ProtectedRoute>} />
            <Route path="/quiz/:compId/:difficulty" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
