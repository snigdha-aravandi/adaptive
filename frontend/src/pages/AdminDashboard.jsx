import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, BarChart2, Plus, Trash2, PieChart, Activity, ShieldCheck, BookOpen, Clock, Save, Search, RefreshCcw } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [compStats, setCompStats] = useState([]);
  const [resources, setResources] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState(null);
  const [newQuestion, setNewQuestion] = useState({
    competency_id: 1, question_text: '', option_a: '', option_b: '', 
    option_c: '', option_d: '', correct_option: 'A', difficulty: 'easy', explanation: ''
  });

  useEffect(() => {
    fetchAdminData();
  }, []);

  const safeFetch = async (url, setter) => {
    try {
      const res = await api.get(url);
      if (setter) setter(res.data);
      return res.data;
    } catch (err) {
      console.error(`Failed: ${url}`, err);
      if (!errorStatus) setErrorStatus(err.response?.status || 'Blocked/CORS');
      return null;
    }
  };

  const fetchAdminData = async () => {
    setLoading(true);
    await Promise.all([
      safeFetch('/admin/analytics', setStats),
      safeFetch('/admin/users', setUsers),
      safeFetch('/admin/competency-stats', setCompStats),
      safeFetch('/admin/resources', setResources),
      safeFetch('/admin/questions', setAllQuestions)
    ]);
    setLoading(false);
  };

  const handleUpdateResource = async (id, data) => {
    try {
      await api.put(`/admin/resource/${id}`, data);
      toast.success("Curriculum Architect Synchronized");
      fetchAdminData();
    } catch (err) {
      toast.error("Resource Write Failure");
    }
  };

  const handleDeleteQuestion = async (id) => {
    if (!window.confirm("Purge this assessment item permanently?")) return;
    try {
      await api.delete(`/admin/question/${id}`);
      toast.success("Assessment Link Terminated");
      setAllQuestions(prev => prev.filter(q => q.id !== id));
    } catch (err) {
      toast.error("Operations Failure");
    }
  };

  const handleCreateQuestion = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/question', newQuestion);
      toast.success("Neural Assessment Item Injected");
      setNewQuestion({ ...newQuestion, question_text: '' });
      fetchAdminData();
    } catch (err) {
      toast.error("Injection Protocol Blocked");
    }
  };

  if (loading) return <div className="h-screen bg-[#0F172A] flex flex-col items-center justify-center space-y-6">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 shadow-lg shadow-blue-500/20"></div>
    <p className="text-blue-500 font-black text-[10px] uppercase tracking-[0.4em] animate-pulse">Syncing Vanguard Core...</p>
  </div>;
  
  if (!stats) return (
    <div className="h-screen bg-[#0F172A] flex flex-col items-center justify-center space-y-6">
       <div className="text-red-500 font-black text-6xl tracking-tighter animate-pulse text-center">ACCESS<br/>DENIED</div>
       <div className="bg-red-500/10 border border-red-500/20 px-6 py-3 rounded-2xl text-red-500 font-bold uppercase tracking-widest text-[10px]">
          Status Code: {errorStatus} | Role Trace: {localStorage.getItem('token') ? 'Learner Node Account' : 'Guest/Missing Token'}
       </div>
       <p className="text-slate-500 text-[10px] font-black uppercase text-center max-w-sm tracking-widest leading-relaxed opacity-60">
          Ensure you log in with admin@system.com. If problem persists, use "END SESSION" and re-authenticate.
       </p>
       <button onClick={() => window.location.reload()} className="text-slate-500 hover:text-white transition-colors underline font-bold text-xs uppercase tracking-widest">Retry Connection</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0F172A] p-8 max-w-screen-2xl mx-auto space-y-10">
      <header className="flex justify-between items-end">
         <div className="space-y-1">
            <div className="flex items-center gap-2 text-blue-500 font-black text-xs uppercase tracking-[0.3em]">
               <ShieldCheck size={14} /> Vanguard Core Management
            </div>
            <h1 className="text-5xl font-black text-white leading-none">Vanguard <span className="text-blue-500">Core</span></h1>
         </div>
         <button onClick={fetchAdminData} className="p-4 bg-white/5 border border-white/10 rounded-2xl text-blue-500 hover:bg-white/10 transition-all shadow-xl">
            <RefreshCcw size={20} />
         </button>
      </header>

      <nav className="flex gap-4 border-b border-white/10 pb-4">
         {['Stats', 'Curriculum', 'Assessment', 'Learners'].map(t => (
            <button 
               key={t}
               onClick={() => setActiveTab(t.toLowerCase())}
               className={`px-6 py-2 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === t.toLowerCase() ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:text-white'}`}
            >
               {t}
            </button>
         ))}
      </nav>

      <main className="min-h-[600px]">
         <AnimatePresence mode="wait">
            {activeTab === 'stats' && (
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                     {[
                        { label: 'Network Population', value: stats.total_users, icon: <Users /> },
                        { label: 'Neural Assessments', value: stats.total_attempts, icon: <Activity /> },
                        { label: 'Global Accuracy', value: `${stats.avg_score}%`, icon: <BarChart2 /> },
                        { label: 'Hot Topic', value: stats.most_attempted_competency, icon: <PieChart /> },
                     ].map((s, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2rem] backdrop-blur-3xl shadow-2xl">
                           <div className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-4 flex items-center gap-3">
                              {s.icon} {s.label}
                           </div>
                           <div className="text-4xl font-black text-white">{s.value}</div>
                        </div>
                     ))}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                     <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem]">
                        <h3 className="text-xl font-black text-white mb-8 uppercase tracking-widest flex items-center gap-2"><Clock size={20} className="text-blue-500" /> Live Activity Feed</h3>
                        <div className="space-y-4">
                           {stats.recent_attempts.map((a, i) => (
                              <div key={i} className="flex items-center justify-between p-5 bg-black/20 rounded-2xl border border-white/5 transition-all hover:bg-white/5">
                                 <div>
                                    <span className="text-white font-black">{a.username}</span>
                                    <span className="text-slate-500 text-[10px] px-2 italic uppercase tracking-widest">completed</span>
                                    <span className="text-blue-500 font-black">{a.comp}</span>
                                 </div>
                                 <div className={`font-black text-lg ${a.score >= 70 ? 'text-emerald-500' : 'text-red-500'}`}>{a.score}%</div>
                              </div>
                           ))}
                        </div>
                     </div>
                     <div className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem]">
                        <h3 className="text-xl font-black text-white mb-8 uppercase tracking-widest flex items-center gap-2"><BarChart2 size={20} className="text-blue-500" /> System Metrics</h3>
                        <div className="space-y-6">
                           {compStats.map((c, i) => (
                              <div key={i} className="space-y-2">
                                 <div className="flex justify-between text-[10px] font-black px-1">
                                    <span className="text-slate-500 uppercase tracking-widest">{c.name}</span>
                                    <span className="text-white">{c.avg_score ? c.avg_score.toFixed(1) : 0}%</span>
                                 </div>
                                 <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${c.avg_score || 0}%` }} className="h-full bg-blue-500" />
                                 </div>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
               </motion.div>
            )}

            {activeTab === 'curriculum' && (
               <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                  <div className="grid grid-cols-1 gap-8">
                     {resources.map((r, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] space-y-8">
                           <div className="flex items-center justify-between border-b border-white/10 pb-6">
                              <h3 className="text-3xl font-black text-white uppercase">{r.name}</h3>
                              <button onClick={() => handleUpdateResource(r.id, r)} className="flex items-center gap-2 bg-blue-500 text-white font-black px-8 py-3.5 rounded-xl hover:scale-105 transition-all text-[10px] shadow-lg shadow-blue-500/20">
                                 <Save size={16} /> SAVE CHANGES
                              </button>
                           </div>
                           <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                              <div className="space-y-6">
                                 <div className="space-y-2">
                                    <label className="text-blue-500 text-[10px] font-black uppercase tracking-widest ml-1">YouTube Embed Core</label>
                                    <input value={r.video_url} onChange={e => {
                                       const next = [...resources]; next[i].video_url = e.target.value; setResources(next);
                                    }} className="w-full bg-black/40 p-4 border border-white/10 rounded-2xl text-slate-300 outline-none focus:border-blue-500 text-sm font-medium" />
                                 </div>
                                 
                                 <div className="space-y-2">
                                    <label className="text-blue-500 text-[10px] font-black uppercase tracking-widest ml-1">Curriculum Documentation</label>
                                    <textarea rows={4} value={r.documentation} onChange={e => {
                                       const next = [...resources]; next[i].documentation = e.target.value; setResources(next);
                                    }} className="w-full bg-black/40 p-4 border border-white/10 rounded-2xl text-slate-300 outline-none focus:border-blue-500 text-sm leading-relaxed" />
                                 </div>
                              </div>
                              <div className="space-y-6">
                                 <div className="space-y-2">
                                    <label className="text-emerald-500 text-[10px] font-black uppercase tracking-widest ml-1">Live Python Examples</label>
                                    <textarea rows={8} value={r.examples} onChange={e => {
                                       const next = [...resources]; next[i].examples = e.target.value; setResources(next);
                                    }} className="w-full bg-black/60 p-5 border border-white/10 rounded-2xl text-emerald-500 font-mono text-xs outline-none focus:border-emerald-500 leading-relaxed shadow-inner" />
                                 </div>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </motion.div>
            )}

            {activeTab === 'assessment' && (
               <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-12">
                  <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem]">
                     <h3 className="text-white font-black mb-8 uppercase tracking-widest flex items-center gap-2"><Plus size={20} className="text-emerald-500" /> Manual Question Entry</h3>
                     <form onSubmit={handleCreateQuestion} className="space-y-6">
                        <textarea className="w-full bg-black/60 p-6 rounded-2xl border border-white/10 text-white outline-none focus:border-blue-500 font-medium" placeholder="Describe the logical assessment item..." value={newQuestion.question_text} onChange={e => setNewQuestion({...newQuestion, question_text: e.target.value})} />
                        <div className="grid grid-cols-2 gap-5">
                           {['a','b','c','d'].map(o => (
                              <input key={o} className="bg-black/40 p-4 border border-white/10 rounded-xl text-white outline-none focus:border-blue-500" placeholder={`Option ${o.toUpperCase()}`} value={newQuestion[`option_${o}`]} onChange={e => setNewQuestion({...newQuestion, [`option_${o}`]: e.target.value})} />
                           ))}
                        </div>
                        <div className="flex gap-4">
                           <select className="bg-black/60 p-4 border border-white/10 rounded-xl text-white outline-none grow" value={newQuestion.correct_option} onChange={e => setNewQuestion({...newQuestion, correct_option: e.target.value})}>
                              {['A','B','C','D'].map(o => <option key={o} value={o}>Master Correct Option: {o}</option>)}
                           </select>
                           <button type="submit" className="bg-blue-500 text-white font-black px-10 rounded-xl hover:scale-105 transition-all shadow-lg shadow-blue-500/20 uppercase tracking-widest text-xs">Inject Neural Asset</button>
                        </div>
                     </form>
                  </div>

                  <div className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem]">
                     <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-4">
                        <h3 className="text-white font-black uppercase tracking-widest flex items-center gap-2"><Search size={20} /> Deep Audit Index</h3>
                        <input className="bg-black/40 px-8 py-3.5 border border-white/10 rounded-full text-white text-xs outline-none focus:border-blue-500 min-w-[350px] shadow-inner" placeholder="Search indices or topic logic..." />
                     </div>
                     <div className="space-y-3">
                        {allQuestions.map(q => (
                           <div key={q.id} className="bg-white/2 p-5 rounded-2xl border border-white/5 flex justify-between items-center group hover:bg-white/5 transition-all">
                              <div className="flex items-center">
                                 <span className="bg-blue-500/20 px-3 py-1.5 rounded-lg text-blue-500 text-[10px] font-black uppercase mr-5 border border-blue-500/10">#{q.id}</span>
                                 <span className="text-slate-400 font-medium text-sm">{q.question_text.slice(0, 100)}...</span>
                              </div>
                              <button onClick={() => handleDeleteQuestion(q.id)} className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-lg">
                                 <Trash2 size={18} />
                              </button>
                           </div>
                        ))}
                     </div>
                  </div>
               </motion.div>
            )}

            {activeTab === 'learners' && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/5 border border-white/10 p-12 rounded-[2.5rem] shadow-2xl">
                  <table className="w-full">
                     <thead>
                        <tr className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] border-b border-white/10">
                           <th className="pb-8 pl-6 text-left">Identity Profile</th>
                           <th className="pb-8 text-left">Secure Gateway</th>
                           <th className="pb-8 text-left">Nexus Privileges</th>
                        </tr>
                     </thead>
                     <tbody className="text-slate-300 border-none">
                        {users.map(u => (
                           <tr key={u.id} className="border-b border-white/2 hover:bg-white/2 transition-all group">
                              <td className="py-7 pl-6 font-black text-xl group-hover:text-blue-500 transition-colors">{u.username}</td>
                              <td className="py-7 font-medium opacity-60 text-sm tracking-tight">{u.email}</td>
                              <td className="py-7">
                                 <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[10px] font-black tracking-[0.1em] ${u.email.toLowerCase() === 'admin@system.com' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20 shadow-blue-500/5 shadow-lg' : 'bg-slate-500/10 text-slate-400 border border-slate-500/10'}`}>
                                    {u.email.toLowerCase() === 'admin@system.com' ? <ShieldCheck size={14} /> : <Users size={14} />}
                                    {u.email.toLowerCase() === 'admin@system.com' ? 'SUPERUSER' : 'LEARNER'}
                                 </div>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </motion.div>
            )}
         </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminDashboard;
