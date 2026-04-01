import React, { useState, useEffect } from 'react';
import ReactFlow, { Handle, Position, Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Zap, CheckCircle, BookOpen, Code, Lightbulb, ChevronLeft, ExternalLink } from 'lucide-react';

const CustomNode = ({ data }) => {
  const isMastered = data.is_mastered;
  const isUnlocked = data.is_unlocked;
  const statusColor = !isUnlocked ? 'bg-[#991B1B]/80' : (isMastered ? 'bg-[#065F46]/80' : 'bg-[#1E3A8A]/80');
  const borderColor = !isUnlocked ? 'border-red-900' : (isMastered ? 'border-emerald-900' : 'border-blue-900');
  const Icon = !isUnlocked ? <Lock size={16} /> : (isMastered ? <CheckCircle size={16} /> : <Zap size={16} className="animate-pulse" />);

  return (
    <div className={`p-6 rounded-2xl border-2 text-white min-w-[220px] shadow-2xl backdrop-blur-md transition-all ${statusColor} ${borderColor}`}>
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-black uppercase tracking-widest bg-black/20 px-2 py-0.5 rounded-full">{!isUnlocked ? 'Locked' : (isMastered ? 'Mastered' : 'Progress')}</span>
        {Icon}
      </div>
      <h3 className="font-black text-lg mb-1 leading-tight">{data.label}</h3>
      <div className="h-1.5 w-full bg-black/10 rounded-full overflow-hidden mt-2">
        <motion.div initial={{ width: 0 }} animate={{ width: `${data.mastery_level}%` }} className="h-full bg-white" />
      </div>
      <p className="text-[10px] text-white/70 text-right mt-1 font-bold">{data.mastery_level}% Mastery</p>
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  );
};

const nodeTypes = { custom: CustomNode };

const CompetencyGraph = () => {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [selectedComp, setSelectedComp] = useState(null);
  const [resources, setResources] = useState(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get('/graph/competencies');
        const comps = res.data.competencies;
        const nodePositions = {
          "Variables & Data Types": { x: 300, y: 50 },
          "Control Flow": { x: 150, y: 200 },
          "Loops": { x: 450, y: 200 },
          "Functions": { x: 300, y: 350 },
          "Lists & Dictionaries": { x: 150, y: 500 },
          "File Handling": { x: 450, y: 500 }
        };

        const formattedNodes = comps.map((node) => ({
          id: node.id.toString(),
          type: 'custom',
          position: nodePositions[node.name] || { x: 0, y: 0 },
          data: { label: node.name, ...node },
        }));

        const formattedEdges = comps.flatMap(node => 
          node.prerequisites.map(prereq_id => ({
            id: `e${prereq_id}-${node.id}`,
            source: prereq_id.toString(),
            target: node.id.toString(),
            animated: true,
            style: { stroke: '#3B82F6', strokeWidth: 4 },
            markerEnd: { type: 'arrowclosed', color: '#3B82F6' }
          }))
        );

        setNodes(formattedNodes);
        setEdges(formattedEdges);

        // Check for deep-link selection
        const topicId = searchParams.get('topic');
        if (topicId) {
          const comp = comps.find(c => c.id.toString() === topicId);
          if (comp) {
            setSelectedComp(comp);
            fetchResources(topicId);
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [searchParams]);

  const fetchResources = async (id) => {
    setResources(null);
    try {
      const res = await api.get(`/graph/resources/${id}`);
      setResources(res.data);
    } catch (err) {
      console.error("Resources not found:", err);
    }
  };

  const handleNodeClick = (_, node) => {
    setSelectedComp(node.data);
    fetchResources(node.id);
  };

  return (
    <div className="min-h-screen w-full bg-[#0F172A] p-8 flex gap-8">
      <AnimatePresence>
        {selectedComp && (
          <motion.div 
            initial={{ x: -250, opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }} 
            exit={{ x: -250, opacity: 0 }} 
            className="w-[480px] h-full bg-white/5 backdrop-blur-3xl border-r border-white/10 shrink-0 z-10 flex flex-col rounded-3xl overflow-y-auto custom-scrollbar shadow-2xl"
          >
            <div className="p-8">
              <button onClick={() => setSelectedComp(null)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors font-bold text-xs uppercase tracking-widest">
                <ChevronLeft size={16} /> Back to Map
              </button>
              
              <h2 className="text-3xl font-black text-white mb-1">{selectedComp.name}</h2>
              <p className="text-slate-400 text-sm mb-8 leading-relaxed">{selectedComp.description}</p>
              
              <button 
                disabled={!selectedComp.is_unlocked}
                onClick={() => navigate(`/quiz/${selectedComp.id}/${selectedComp.current_difficulty}`)}
                className={`w-full py-5 rounded-2xl font-black text-lg mb-10 transition-all ${selectedComp.is_unlocked ? 'bg-[#3B82F6] text-white shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-95' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
              >
                {selectedComp.is_unlocked ? 'Start Adaptive Quiz' : 'Topic Gated'}
              </button>

              {resources ? (
                <div className="space-y-10">
                  <div className="rounded-2xl overflow-hidden border-2 border-white/10 bg-black aspect-video shadow-2xl">
                    <iframe className="w-full h-full" src={resources.video_url} title="Video" frameBorder="0" allowFullScreen></iframe>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3 text-[#3B82F6] font-bold uppercase tracking-widest text-[10px]">
                         <BookOpen size={14} /> Documentation
                       </div>
                       {resources.doc_url && (
                         <a href={resources.doc_url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-[10px] font-bold">
                            Official Tutorial <ExternalLink size={12} />
                         </a>
                       )}
                    </div>
                    <p className="text-slate-300 leading-relaxed text-sm bg-white/5 p-5 rounded-2xl border border-white/5">{resources.documentation}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[#10B981] font-bold uppercase tracking-widest text-[10px]">
                      <Code size={14} /> Example Snippet
                    </div>
                    <pre className="bg-black/60 p-5 rounded-2xl border border-white/10 text-emerald-400 text-xs font-mono overflow-x-auto shadow-inner leading-relaxed">
                      {resources.examples}
                    </pre>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 text-[#F59E0B] font-bold uppercase tracking-widest text-[10px]">
                      <Lightbulb size={14} /> Core Concepts
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {resources.key_points.split(',').map((pt, i) => (
                        <div key={i} className="flex items-center gap-3 bg-white/3 p-4 rounded-xl border border-white/5 text-slate-300 text-[13px] font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                          {pt.trim()}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 text-slate-500">
                   <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#3B82F6] mb-4 opacity-50"></div>
                   <p className="font-black text-[10px] uppercase tracking-[0.2em]">Synchronizing Resources</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 rounded-3xl overflow-hidden border border-white/5 bg-[#0F172A]" style={{ width: '100%', height: 'calc(100vh - 120px)' }}>
        <ReactFlow 
          nodes={nodes} 
          edges={edges} 
          nodeTypes={nodeTypes}
          onNodeClick={handleNodeClick}
          fitView
        >
          <Background color="#1e293b" gap={24} variant="dots" opacity={0.4} />
          <Controls className="bg-white/5 border border-white/10 fill-white custom-flow-controls" />
        </ReactFlow>
      </div>
    </div>
  );
};

export default CompetencyGraph;
