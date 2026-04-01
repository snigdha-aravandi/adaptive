import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Activity, Brain, PieChart, TrendingUp, Info } from 'lucide-react';

const Progress = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/graph/competencies');
        setData(res.data.competencies || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const featureImportance = [
    { name: 'SuccessRate', value: 45, color: '#3B82F6' },
    { name: 'AvgScore', value: 30, color: '#10B981' },
    { name: 'Mastery', value: 15, color: '#F59E0B' },
    { name: 'OverallMastery', value: 7, color: '#EF4444' },
    { name: 'Attempts', value: 3, color: '#8B5CF6' }
  ];

  if (loading) return <div className="h-screen w-full flex items-center justify-center text-primary font-black animate-pulse">Computing Progress Matrix...</div>;

  return (
    <div className="min-h-screen p-8 bg-background pb-32 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <h1 className="text-4xl font-black text-white mb-2 flex items-center gap-4"><Activity size={40} className="text-primary" /> Learning Analytics</h1>
        <p className="text-slate-400 font-medium">Deep dive into your mastery performance and ML feature weights.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Per-Competency Cards */}
        <div className="space-y-6">
           <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-[0.2em] flex items-center gap-3">
              <Brain size={20} className="text-primary" /> Skill Breakdown
           </h3>
           <div className="grid grid-cols-1 gap-4">
              {data.map((comp, i) => (
                 <motion.div 
                    key={comp.id} 
                    initial={{ scale: 0.95, opacity: 0 }} 
                    animate={{ scale: 1, opacity: 1 }} 
                    transition={{ delay: i * 0.05 }}
                    className="glass p-6 flex flex-col gap-4 group hover:bg-white/5 transition-all"
                 >
                    <div className="flex justify-between items-start">
                       <div>
                          <h4 className="text-white font-bold text-lg">{comp.name}</h4>
                          <p className="text-slate-500 text-sm italic">{comp.current_difficulty} Level</p>
                       </div>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.1em] ${
                           comp.is_mastered ? 'bg-green-500/20 text-green-500' : (!comp.is_unlocked ? 'bg-red-500/20 text-red-500' : 'bg-blue-500/20 text-blue-500')
                        }`}>
                           {comp.is_mastered ? 'Mastered' : (!comp.is_unlocked ? 'Locked' : 'In Progress')}
                        </span>
                    </div>
                    <div className="space-y-2">
                       <div className="flex justify-between text-xs font-bold text-slate-300">
                          <span>Mastery Progress</span>
                          <span className="text-white">{Math.round(comp.mastery_level)}%</span>
                       </div>
                       <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                             initial={{ width: 0 }} 
                             animate={{ width: `${comp.mastery_level}%` }} 
                             className={`h-full ${comp.is_mastered ? 'bg-green-500' : 'bg-blue-500'}`} 
                          />
                       </div>
                    </div>
                 </motion.div>
              ))}
           </div>
        </div>

        {/* Feature Importance Section */}
        <div className="space-y-8">
           <div className="glass p-8 border border-white/5 glow-blue h-full flex flex-col">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold text-white uppercase tracking-[0.2em] flex items-center gap-3"><PieChart size={20} className="text-primary" /> ML Logic</h3>
                <div className="p-2 rounded-full hover:bg-white/10 cursor-help" title="These weights show what factors our Random Forest model prioritizes for mastery prediction.">
                  <Info size={16} className="text-slate-500" />
                </div>
              </div>

              <div className="flex-1 w-full min-h-[300px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={featureImportance} layout="vertical" margin={{ left: 20 }}>
                       <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                       <XAxis type="number" hide />
                       <YAxis 
                          dataKey="name" 
                          type="category" 
                          tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 'bold' }} 
                          width={100}
                       />
                       <Tooltip 
                          cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
                          contentStyle={{ background: '#0F172A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                       />
                       <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                          {featureImportance.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                       </Bar>
                    </BarChart>
                 </ResponsiveContainer>
              </div>

              <div className="mt-8 p-6 bg-primary/5 rounded-2xl border border-primary/20">
                 <div className="flex items-center gap-3 text-primary font-bold mb-2"><TrendingUp size={18} /> PREDICTION MODEL</div>
                 <p className="text-slate-400 text-sm leading-relaxed">
                    Our <span className="text-white font-bold underline">Random Forest Classifier</span> calculates mastery by analyzing weightings of Success Rate, Average Score, and Interaction Consistency. Your trajectory is normalized against aggregate learner data.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
