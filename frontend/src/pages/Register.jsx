import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { UserPlus, User, Mail, Lock, Sparkles } from 'lucide-react';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(username, email, password);
      toast.success('Account created! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.msg || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden selection:bg-success selection:text-white">
      {/* Left Side: Animated Brand Area */}
      <div className="hidden lg:flex w-1/2 flex-col justify-center items-center relative overflow-hidden bg-gradient-to-br from-slate-900 to-success/10">
        <div className="absolute inset-0 z-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-success/20 rounded-full blur-xl"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [1, 2, 1], 
                opacity: [0.1, 0.4, 0.1],
                x: [Math.random() * 800, Math.random() * 800],
                y: [Math.random() * 800, Math.random() * 800]
              }}
              transition={{ duration: 10 + i, repeat: Infinity }}
              style={{ width: (i + 5) * 10, height: (i + 5) * 10 }}
            />
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="z-10 text-center px-12">
          <div className="bg-success/20 w-24 h-24 rounded-3xl mb-8 flex items-center justify-center glass glow-green mx-auto border border-success/30">
            <Sparkles size={48} className="text-success animate-pulse" />
          </div>
          <h1 className="text-6xl font-black text-white mb-6 leading-tight">Start Your <br /> <span className="text-success">Evolution.</span></h1>
          <p className="text-slate-400 text-xl font-light">Join the elite network of adaptive learners. <br />Your personalized Python path starts here.</p>
        </motion.div>
      </div>

      {/* Right Side: Form Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md glass p-10 glow-green overflow-hidden">
          <div className="mb-10">
            <p className="text-slate-400 text-sm mb-2 uppercase tracking-widest font-bold">New Trajectory</p>
            <h2 className="text-4xl font-black text-white">Join Platform</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
             <div className="space-y-2">
              <label className="text-slate-300 text-sm font-medium">Username</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="text"
                  placeholder="Choose a handle"
                  className="w-full bg-slate-800/50 border border-slate-700/50 text-white rounded-xl py-4 pl-12 pr-4 focus:border-success/50 focus:ring-1 focus:ring-success/50 transition-all outline-none"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-slate-300 text-sm font-medium">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full bg-slate-800/50 border border-slate-700/50 text-white rounded-xl py-4 pl-12 pr-4 focus:border-success/50 focus:ring-1 focus:ring-success/50 transition-all outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-slate-300 text-sm font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-slate-800/50 border border-slate-700/50 text-white rounded-xl py-4 pl-12 pr-4 focus:border-success/50 focus:ring-1 focus:ring-success/50 transition-all outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-success hover:bg-emerald-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 group transition-all glow-green"
            >
              {loading ? 'Creating Profiling...' : (
                <>
                  Initialize Account <UserPlus size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="mt-10 text-center text-slate-400">Already a member? <Link to="/login" className="text-success font-bold hover:underline">Access Portal</Link></p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
