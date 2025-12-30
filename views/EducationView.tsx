
import React, { useState } from 'react';
import { 
  Plus, 
  CheckSquare, 
  Square, 
  TrendingUp, 
  Users, 
  X, 
  Save, 
  Trash2, 
  Download,
  ListPlus
} from 'lucide-react';
import { exportToCSV } from '../utils/exportUtils';

interface EducationProgram {
  id: string;
  name: string;
  planned: string[];
  executed: string[];
}

const EducationView = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [programs, setPrograms] = useState<EducationProgram[]>([
    { 
      id: 'E1',
      name: 'Semana da Água 2024', 
      planned: ['Palestra técnica', 'Distribuição de brindes', 'Treinamento campo'], 
      executed: ['Palestra técnica', 'Distribuição de brindes'] 
    },
    { 
      id: 'E2',
      name: 'Campanha Resíduo Zero', 
      planned: ['Nova sinalização', 'Gincana de reciclagem'], 
      executed: ['Nova sinalização', 'Gincana de reciclagem'] 
    }
  ]);

  // Form States
  const [newName, setNewName] = useState('');
  const [newActivity, setNewActivity] = useState('');
  const [tempActivities, setTempActivities] = useState<string[]>([]);

  const handleAddActivity = () => {
    if (newActivity.trim()) {
      setTempActivities([...tempActivities, newActivity.trim()]);
      setNewActivity('');
    }
  };

  const removeTempActivity = (index: number) => {
    setTempActivities(tempActivities.filter((_, i) => i !== index));
  };

  const handleSaveProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempActivities.length === 0) {
      alert("Adicione pelo menos uma atividade planejada.");
      return;
    }
    const newProgram: EducationProgram = {
      id: `E${Date.now()}`,
      name: newName,
      planned: tempActivities,
      executed: []
    };
    setPrograms([newProgram, ...programs]);
    setIsModalOpen(false);
    setNewName('');
    setTempActivities([]);
  };

  const toggleExecution = (programId: string, activity: string) => {
    setPrograms(programs.map(p => {
      if (p.id === programId) {
        const isExecuted = p.executed.includes(activity);
        return {
          ...p,
          executed: isExecuted 
            ? p.executed.filter(a => a !== activity)
            : [...p.executed, activity]
        };
      }
      return p;
    }));
  };

  const deleteProgram = (id: string) => {
    if (confirm('Deseja excluir este programa de educação?')) {
      setPrograms(programs.filter(p => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Modal de Cadastro */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Users className="text-emerald-600" size={20} />
                Novo Programa de Educação
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProgram} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Nome do Programa / Campanha</label>
                <input 
                  required
                  type="text" 
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  placeholder="Ex: Treinamento de Coleta Seletiva"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Atividades Planejadas</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={newActivity}
                    onChange={e => setNewActivity(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && (e.preventDefault(), handleAddActivity())}
                    placeholder="Adicionar atividade..."
                    className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  />
                  <button 
                    type="button"
                    onClick={handleAddActivity}
                    className="bg-slate-100 text-slate-600 px-3 rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                
                <div className="mt-3 space-y-2 max-h-40 overflow-y-auto">
                  {tempActivities.map((act, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                      <span className="text-sm text-slate-700">{act}</span>
                      <button type="button" onClick={() => removeTempActivity(idx)} className="text-slate-400 hover:text-red-500">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 mt-4">
                <Save size={18} />
                Salvar Programa
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Educação Ambiental</h2>
          <p className="text-slate-500">Gestão de programas de conscientização e campanhas executadas.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => exportToCSV('educacao_ambiental', programs)}
            className="p-2 text-slate-600 hover:bg-white rounded-lg border border-slate-200 shadow-sm flex items-center gap-2 transition-all"
          >
            <Download size={18} />
            <span className="text-sm font-bold">Exportar</span>
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <Plus size={20} />
            Novo Programa
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {programs.map((c) => {
          const effectiveness = c.planned.length > 0 
            ? Math.round((c.executed.length / c.planned.length) * 100) 
            : 0;

          return (
            <div key={c.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:border-emerald-200 transition-all group relative">
              <button 
                onClick={() => deleteProgram(c.id)}
                className="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-2"
              >
                <Trash2 size={18} />
              </button>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{c.name}</h3>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mt-1">Status de Conscientização</p>
                  </div>
                  <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl">
                    <TrendingUp size={20} />
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                        <ListPlus size={14} /> Atividades (Clique para Marcar)
                      </h4>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        {c.executed.length}/{c.planned.length}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      {c.planned.map((p, idx) => {
                        const isExecuted = c.executed.includes(p);
                        return (
                          <button 
                            key={idx} 
                            onClick={() => toggleExecution(c.id, p)}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left group/item ${
                              isExecuted 
                                ? 'bg-emerald-50/50 border-emerald-100 text-slate-900' 
                                : 'bg-slate-50 border-slate-100 text-slate-400'
                            }`}
                          >
                            <div className={`transition-transform duration-200 group-active/item:scale-90 ${isExecuted ? 'text-emerald-500' : 'text-slate-300'}`}>
                              {isExecuted ? <CheckSquare size={18} fill="currentColor" fillOpacity={0.1} /> : <Square size={18} />}
                            </div>
                            <span className={`text-sm font-medium ${isExecuted ? '' : 'italic'}`}>
                              {p}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/50">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <svg className="w-12 h-12 transform -rotate-90">
                          <circle
                            cx="24"
                            cy="24"
                            r="20"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="transparent"
                            className="text-emerald-100"
                          />
                          <circle
                            cx="24"
                            cy="24"
                            r="20"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="transparent"
                            strokeDasharray={125.6}
                            strokeDashoffset={125.6 - (effectiveness / 100) * 125.6}
                            className="text-emerald-500 transition-all duration-1000 ease-out"
                          />
                        </svg>
                        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-black text-emerald-700">
                          {effectiveness}%
                        </span>
                      </div>
                      <div>
                        <span className="text-xs font-bold text-emerald-800 block">Efetividade Final</span>
                        <span className="text-[10px] text-emerald-600 font-medium">Meta: 100% Execução</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Tipo de Programa</p>
                      <p className="text-xs font-bold text-slate-700">Externo / Interno</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {programs.length === 0 && (
          <div className="col-span-full py-20 text-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl">
            <Users className="mx-auto text-slate-300 mb-4" size={48} />
            <p className="text-slate-500 font-medium">Nenhum programa de educação ambiental registrado.</p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="mt-4 text-emerald-600 font-bold hover:underline"
            >
              Começar agora
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EducationView;
