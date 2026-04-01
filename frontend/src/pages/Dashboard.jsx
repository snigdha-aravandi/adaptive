import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Radar as RadarLine } from 'recharts';
import { Award, Zap, Brain, ChevronRight, Activity, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [competencies, setCompetencies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/graph/competencies');
        setCompetencies(res.data.competencies || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="h-screen bg-[#0F172A] flex items-center justify-center text-[#3B82F6] font-bold">Initializing...</div>;

  const totalMastery = competencies.reduce((acc, c) => acc + (c.mastery_level || 0), 0);
  const overallMastery = competencies.length > 0 ? (totalMastery / competencies.length).toFixed(1) : 0;

  const stats = [
    { label: 'Total Competencies', value: competencies.length, icon: <Brain />, color: '#3B82F6' },
    { label: 'Mastered Topics', value: competencies.filter(c => c.is_mastered).length, icon: <Award />, color: '#10B981' },
    { label: 'In Progress', value: competencies.filter(c => c.is_unlocked && !c.is_mastered).length, icon: <Zap />, color: '#F59E0B' },
    { label: 'Overall Mastery', value: `${overallMastery}%`, icon: <Activity />, color: '#3B82F6' },
  ];

  const radarData = competencies.map(c => ({
    subject: c.name.split(' ')[0],
    A: c.mastery_level,
    fullMark: 100,
  }));

  const recommended = competencies.find(n => n.is_unlocked && !n.is_mastered);

  return (
    <div className="min-h-screen bg-[#0F172A] p-8 max-w-7xl mx-auto font-sans">
      <div className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black text-white">Good morning, <span className="text-[#3B82F6]">{user?.username}</span></h1>
          <p className="text-slate-400 mt-2">Ready to level up your Python skills?</p>
        </div>
        <div className="bg-white/5 border border-white/10 px-6 py-3 rounded-full flex items-center gap-3">
          <Clock size={18} className="text-[#3B82F6]" />
          <span className="text-white font-bold">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {stats.map((s, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <div className="text-slate-400 text-xs mb-1 uppercase font-bold tracking-widest">{s.label}</div>
            <div className="text-3xl font-black text-white">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-white/5 border border-white/10 p-8 rounded-3xl min-h-[400px]">
          <h3 className="text-white font-bold mb-8">Skill Radar</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <RadarLine dataKey="A" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.4} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 bg-white/5 border border-white/10 p-8 rounded-3xl flex flex-col justify-center">
          <h3 className="text-2xl font-black text-white mb-2">Recommended Next Step</h3>
          <p className="text-slate-400 mb-10">Master the next building block in your competency path.</p>

          {recommended ? (
            <div className="bg-white/5 p-8 rounded-2xl border border-white/10 flex justify-between items-center group hover:bg-white/10 transition-all">
              <div>
                <span className="text-[#3B82F6] text-xs font-bold uppercase tracking-widest">Target Competency</span>
                <h4 className="text-2xl font-bold text-white mt-1">{recommended.name}</h4>
              </div>
              <Link to={`/graph?topic=${recommended.id}`} className="bg-[#3B82F6] p-5 rounded-full text-white shadow-lg shadow-blue-500/20 hover:scale-105 transition-all">
                <ChevronRight size={28} />
              </Link>
            </div>
          ) : (
            <div className="text-slate-500 italic">Curriculum complete! Review your mastered topics.</div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
