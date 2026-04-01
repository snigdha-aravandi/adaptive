import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { CheckCircle2, XCircle, Timer, Award, ChevronRight, Play, TrendingUp, Zap } from 'lucide-react';

const Quiz = () => {
    const { compId, difficulty } = useParams();
    const navigate = useNavigate();
    const [questions, setQuestions] = useState([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [score, setScore] = useState(0);
    const [time, setTime] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isFinished, setIsFinished] = useState(false);
    const [loading, setLoading] = useState(true);
    const [predict, setPredict] = useState(null);
    const timerRef = useRef();

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const res = await api.get(`/quiz/questions/${compId}/${difficulty}`);
                setQuestions(res.data);
            } catch (err) {
                toast.error("Failed to load questions");
                navigate('/');
            } finally {
                setLoading(false);
            }
        };
        fetchQuestions();
        
        timerRef.current = setInterval(() => setTime(t => t + 1), 1000);
        return () => clearInterval(timerRef.current);
    }, [compId, difficulty, navigate]);

    const handleAnswer = (optionIndex) => {
        const correctMap = { 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
        const isCorrect = optionIndex === correctMap[questions[currentIdx].correct_option];
        
        if (isCorrect) setScore(s => s + 1);
        
        setSelectedOption(optionIndex);
        setTimeout(() => {
            if (currentIdx < questions.length - 1) {
                setCurrentIdx(c => c + 1);
                setSelectedOption(null);
            } else {
                finishQuiz();
            }
        }, 800);
    };

    const finishQuiz = async () => {
        clearInterval(timerRef.current);
        const finalScore = (score / questions.length) * 100;
        try {
            await api.post('/quiz/submit', {
                competency_id: compId,
                score: finalScore,
                difficulty: difficulty,
                time_spent: time
            });
            const predRes = await api.get(`/ml/predict/${compId}`);
            setPredict(predRes.data);
            setIsFinished(true);
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="h-screen w-full flex items-center justify-center text-primary font-black animate-pulse">Synchronizing Neural Path...</div>;

    if (isFinished) {
        const passed = (score / questions.length) * 100 >= 70;
        return (
            <div className="min-h-screen flex items-center justify-center p-8 bg-background">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-2xl glass p-12 text-center relative overflow-hidden flex flex-col glow-blue">
                   <div className="absolute top-0 right-0 p-8 rotate-12 opacity-10"><Award size={200} /></div>
                   <div className={`w-24 h-24 rounded-3xl mx-auto mb-8 flex items-center justify-center glass ${passed ? 'bg-success/10 text-success' : 'bg-locked/10 text-locked'}`}>
                      {passed ? <CheckCircle2 size={48} /> : <XCircle size={48} />}
                   </div>
                   <h2 className="text-5xl font-black text-white mb-4">{passed ? 'Excellent Work!' : 'Retake Required'}</h2>
                   <p className="text-slate-400 text-xl font-medium mb-12">You scored <span className="text-white font-bold">{Math.round((score/questions.length)*100)}%</span> in <span className="capitalize">{difficulty}</span> difficulty.</p>
                   
                   {/* ML Insight Block */}
                   <div className="grid grid-cols-2 gap-6 mb-12 text-left">
                      <div className="glass p-6 border border-white/5 bg-white/5">
                         <div className="flex items-center gap-2 text-primary font-bold text-sm mb-3"><TrendingUp size={16} /> ADAPTIVE PREDICTION</div>
                         <h4 className="text-white text-xl font-black mb-1">Pass Probability</h4>
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden mt-3">
                             <motion.div initial={{ width: 0 }} animate={{ width: `${(predict?.predicted_pass_prob || 0.5) * 100}%` }} className="h-full bg-primary" />
                          </div>
                          <p className="text-[10px] text-slate-500 mt-2 font-bold uppercase tracking-widest text-right">{Math.round((predict?.predicted_pass_prob || 0.5) * 100)}% Confident</p>
                      </div>
                      <div className="glass p-6 border border-white/5 bg-white/5">
                         <div className="flex items-center gap-2 text-progress font-bold text-sm mb-3"><Zap size={16} /> RECOMMENDED LEVEL</div>
                          <h4 className="text-white text-xl font-black mb-1 capitalize">{predict?.recommendation || 'Keep Practicing'}</h4>
                         <p className="text-slate-500 text-[10px] font-bold mt-3 leading-tight">BASED ON RECENT PERFORMANCE VS. COMPLEXITY TRENDS.</p>
                      </div>
                   </div>

                   <div className="flex gap-4">
                       <button onClick={() => navigate('/')} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-5 rounded-2xl transition-all">Back to Dashboard</button>
                       <button onClick={() => navigate('/knowledge')} className="flex-1 bg-primary hover:bg-blue-600 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-2 glow-blue transition-all">Continue Path <ChevronRight size={20} /></button>
                   </div>
                </motion.div>
            </div>
        );
    }

    const currentQ = questions[currentIdx];

    return (
        <div className="min-h-screen p-8 bg-background flex flex-col items-center">
            {/* Top Bar */}
            <div className="w-full max-w-4xl flex justify-between items-end mb-10">
               <div>
                  <h1 className="text-primary font-black uppercase tracking-[0.2em] mb-2 flex items-center gap-2"><Play size={16} fill="currentColor" /> Competency Assessment</h1>
                  <h3 className="text-3xl font-black text-white">Question {currentIdx + 1} of {questions.length}</h3>
               </div>
               <div className="glass-pill px-6 py-3 flex items-center gap-3 border border-white/5 bg-white/5 glow-blue">
                  <Timer size={18} className="text-primary" />
                  <span className="text-xl font-black text-white tabular-nums">{Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}</span>
               </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full max-w-4xl h-3 bg-slate-800/50 rounded-full mb-16 relative overflow-hidden group">
               <motion.div animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }} className="h-full bg-gradient-to-r from-blue-600 to-indigo-400 glow-blue rounded-full" />
            </div>

            {/* Question Area */}
            <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-5 gap-12">
               <div className="lg:col-span-3">
                  <motion.div key={currentIdx} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="glass p-12 glow-blue relative min-h-[300px] flex items-center">
                     <div className="absolute -top-6 -left-6 bg-primary text-white w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-black shadow-xl">Q</div>
                     <p className="text-2xl font-bold text-white leading-relaxed">{currentQ?.question_text}</p>
                  </motion.div>
               </div>

               <div className="lg:col-span-2 space-y-4">
                  {[currentQ?.option_a, currentQ?.option_b, currentQ?.option_c, currentQ?.option_d].map((opt, i) => (
                    <motion.button 
                      key={i} 
                      whileHover={{ scale: 1.02 }} 
                      whileTap={{ scale: 0.98 }} 
                      onClick={() => handleAnswer(i)}
                      className={`w-full text-left p-6 rounded-2xl border-2 transition-all font-bold flex items-center justify-between group ${
                        selectedOption === i 
                        ? 'border-blue-500 bg-blue-500/20 text-white' 
                        : 'border-white/10 bg-white/5 text-white/90 hover:border-white/30 hover:bg-white/10'
                      }`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-sm font-black group-hover:bg-blue-500/20 text-white">{String.fromCharCode(65 + i)}</span>
                        <span className="text-lg font-bold">{opt}</span>
                      </span>
                    </motion.button>
                  ))}
               </div>
            </div>
        </div>
    );
};

export default Quiz;
