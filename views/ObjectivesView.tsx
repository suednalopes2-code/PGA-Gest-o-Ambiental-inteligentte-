
import React, { useState } from 'react';
import { 
  Plus, 
  Target, 
  Calendar, 
  User, 
  Search, 
  X, 
  Save, 
  ClipboardList, 
  TrendingUp,
  FileText,
  Trash2
} from 'lucide-react';
import { Objective, Program } from '../types';

const ObjectivesView = () => {
  const [activeTab, setActiveTab] = useState<'objectives' | 'programs'>('objectives');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // States for data
  const [objectives, setObjectives] = useState<Objective[]>([
    { id: 'O1', name: 'Redução de Emissões GEE', target: '15%', observations: 'Meta de redução de 15% nas emissões de escopo 1 e 2.' },
    { id: 'O2', name: 'Eficiência Hídrica', target: '20%', observations: 'Redução do consumo de água potável em processos industriais.' }
  ]);

  const [programs, setPrograms] = useState<Program[]>([
    { 
      id: 'P1', 
      name: 'Programa de Gerenciamento de Resíduos Sólidos (PGRS)', 
      leader: 'João Silva', 
      protocolDate: '2023-05-12', 
      conditions: 'Relatório trimestral, CDFs mensais', 
      description: 'Controle de toda a cadeia de resíduos.',
      objectiveId: 'O2'
    }
  ]);

  // Form States
  const [newObj, setNewObj] = useState({ name: '', target: '', observations: '' });
  const [newProg, setNewProg] = useState({ 
    name: '', leader: '', protocolDate: '', conditions: '', description: '', objectiveId: '' 
  });

  const handleAddObjective = (e: React.FormEvent) => {
    e.preventDefault();
    const obj: Objective = {
      id: `O${Date.now()}`,
      ...newObj
    };
    setObjectives([...objectives, obj]);
    setIsModalOpen(false);
    setNewObj({ name: '', target: '', observations: '' });
  };

  const handleAddProgram = (e: React.FormEvent) => {
    e.preventDefault();
    const prog: Program = {
      id: `P${Date.now()}`,
      ...newProg
    };
    setPrograms([...programs, prog]);
    setIsModalOpen(false);
    setNewProg({ name: '', leader: '', protocolDate: '', conditions: '', description: '', objectiveId: '' });
  };

  const deleteItem = (id: string, type: 'obj' | 'prog') => {
    if (confirm('Deseja excluir este item?')) {
      if (type === 'obj') setObjectives(objectives.filter(o => o.id !== id));
      else setPrograms(programs.filter(p => p.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Dynamic Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                {activeTab === 'objectives' ? <Target className="text-emerald-600" size={20} /> : <ClipboardList className="text-emerald-600" size={20} />}
                {activeTab === 'objectives' ? 'Novo Objetivo Estratégico' : 'Novo Programa Ambiental'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={activeTab === 'objectives' ? handleAddObjective : handleAddProgram} className="p-6 space-y-4">
              {activeTab === 'objectives' ? (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Nome do Objetivo</label>
                    <input 
                      required
                      type="text" 
                      value={newObj.name}
                      onChange={e => setNewObj({...newObj, name: e.target.value})}
                      placeholder="Ex: Neutralidade de Carbono"
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Meta Quantitativa</label>
                    <input 
                      required
                      type="text" 
                      value={newObj.target}
                      onChange={e => setNewObj({...newObj, target: e.target.value})}
                      placeholder="Ex: 100% até 2030"
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Observações Gerais</label>
                    <textarea 
                      value={newObj.observations}
                      onChange={e => setNewObj({...newObj, observations: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none h-24"
                      placeholder="Detalhes adicionais sobre o objetivo..."
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Nome do Programa</label>
                    <input 
                      required
                      type="text" 
                      value={newProg.name}
                      onChange={e => setNewProg({...newProg, name: e.target.value})}
                      placeholder="Ex: Monitoramento de Fauna"
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Responsável</label>
                      <input 
                        required
                        type="text" 
                        value={newProg.leader}
                        onChange={e => setNewProg({...newProg, leader: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase">Data Protocolo</label>
                      <input 
                        required
                        type="date" 
                        value={newProg.protocolDate}
                        onChange={e => setNewProg({...newProg, protocolDate: e.target.value})}
                        className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Vincular a Objetivo</label>
                    <select 
                      value={newProg.objectiveId}
                      onChange={e => setNewProg({...newProg, objectiveId: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                    >
                      <option value="">Nenhum</option>
                      {objectives.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase">Condicionantes / Descrição</label>
                    <textarea 
                      required
                      value={newProg.description}
                      onChange={e => setNewProg({...newProg, description: e.target.value})}
                      className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none h-20"
                    />
                  </div>
                </>
              )}
              <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 mt-4">
                <Save size={18} />
                Salvar Registro
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Núcleo Estratégico</h2>
          <p className="text-slate-500">Gestão de objetivos e programas ambientais vinculados.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
        >
          <Plus size={20} />
          {activeTab === 'objectives' ? 'Novo Objetivo' : 'Novo Programa'}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('objectives')}
          className={`pb-3 px-2 text-sm font-medium transition-colors relative ${
            activeTab === 'objectives' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          Objetivos do Programa
          {activeTab === 'objectives' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600" />}
        </button>
        <button 
          onClick={() => setActiveTab('programs')}
          className={`pb-3 px-2 text-sm font-medium transition-colors relative ${
            activeTab === 'programs' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          Gestão de Programas
          {activeTab === 'programs' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600" />}
        </button>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeTab === 'objectives' ? (
          objectives.length > 0 ? (
            objectives.map(obj => (
              <div key={obj.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-emerald-200 transition-all group relative">
                <button 
                  onClick={() => deleteItem(obj.id, 'obj')}
                  className="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={16} />
                </button>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <Target size={24} />
                  </div>
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] uppercase font-bold px-2 py-1 rounded">Ativo</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{obj.name}</h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-3">{obj.observations}</p>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-emerald-600">
                    <TrendingUp size={14} />
                    <span className="text-xs font-bold">Meta: {obj.target}</span>
                  </div>
                  <button className="text-slate-400 text-xs font-bold hover:text-emerald-600">Ver Planilha</button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <p className="text-slate-500">Nenhum objetivo cadastrado ainda.</p>
            </div>
          )
        ) : (
          programs.length > 0 ? (
            programs.map(prog => (
              <div key={prog.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm col-span-full hover:border-emerald-200 transition-all group relative">
                <button 
                  onClick={() => deleteItem(prog.id, 'prog')}
                  className="absolute top-6 right-6 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={20} />
                </button>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{prog.name}</h3>
                    <div className="flex flex-wrap gap-4 mt-2">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <User size={14} className="text-slate-400" />
                        Responsável: <span className="font-bold text-slate-700">{prog.leader}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Calendar size={14} className="text-slate-400" />
                        Protocolo: {prog.protocolDate}
                      </div>
                    </div>
                  </div>
                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-semibold self-start lg:self-center">Em Execução</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-2">
                      <FileText size={12} /> Descrição do Programa
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {prog.description}
                    </p>
                  </div>
                  <div className="bg-emerald-50/30 p-4 rounded-lg border border-emerald-100/50">
                    <h4 className="text-xs font-bold text-emerald-700 uppercase mb-2">Objetivo Vinculado</h4>
                    <p className="text-sm font-bold text-slate-700">
                      {objectives.find(o => o.id === prog.objectiveId)?.name || 'Nenhum objetivo vinculado'}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <p className="text-slate-500">Nenhum programa cadastrado ainda.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default ObjectivesView;
