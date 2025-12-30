
import React, { useState } from 'react';
import { 
  Plus, 
  FileBadge, 
  Calendar, 
  ExternalLink, 
  Download, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  MoreVertical,
  Trash2,
  X,
  Save
} from 'lucide-react';
import { exportToCSV } from '../utils/exportUtils';

interface Condition {
  id: string;
  description: string;
  deadline: string;
  status: 'Pendente' | 'OK' | 'Em Andamento' | 'Atrasado';
}

interface LicenseWithConditions {
  id: string;
  type: string;
  number: string;
  issuer: string;
  date: string;
  status: 'critical' | 'ok';
  conditions: Condition[];
}

const LicensingView = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isAddingLicense, setIsAddingLicense] = useState(false);
  const [isAddingCondition, setIsAddingCondition] = useState<string | null>(null);

  // Licenses State
  const [licenses, setLicenses] = useState<LicenseWithConditions[]>([
    { 
      id: 'L1',
      type: 'Licença de Instalação (LI)', 
      number: 'LP 455/2023', 
      issuer: 'IBAMA', 
      date: '2024-12-30', 
      status: 'critical',
      conditions: [
        { id: 'c1', description: 'Relatório Semestral de Monitoramento Bioespeleológico', deadline: '2024-06-30', status: 'Pendente' },
        { id: 'c2', description: 'Monitoramento de Ruído e Vibrações - Etapa Obras', deadline: '2024-05-15', status: 'OK' }
      ]
    }
  ]);

  // Form States for New License
  const [newLic, setNewLic] = useState({ type: '', number: '', issuer: '', date: '' });
  
  // Form State for New Condition
  const [newCond, setNewCond] = useState({ description: '', deadline: '', status: 'Pendente' as const });

  const handleAddLicense = (e: React.FormEvent) => {
    e.preventDefault();
    const license: LicenseWithConditions = {
      id: `L${Date.now()}`,
      ...newLic,
      status: 'ok',
      conditions: []
    };
    setLicenses([license, ...licenses]);
    setIsAddingLicense(false);
    setNewLic({ type: '', number: '', issuer: '', date: '' });
  };

  const handleAddCondition = (licenseId: string) => {
    const condition: Condition = {
      id: `C${Date.now()}`,
      ...newCond
    };
    setLicenses(licenses.map(l => 
      l.id === licenseId ? { ...l, conditions: [...l.conditions, condition] } : l
    ));
    setIsAddingCondition(null);
    setNewCond({ description: '', deadline: '', status: 'Pendente' });
  };

  const updateConditionStatus = (licenseId: string, condId: string, status: Condition['status']) => {
    setLicenses(licenses.map(l => 
      l.id === licenseId ? {
        ...l,
        conditions: l.conditions.map(c => c.id === condId ? { ...c, status } : c)
      } : l
    ));
  };

  const deleteLicense = (id: string) => {
    if(confirm('Deseja realmente excluir esta licença?')) {
      setLicenses(licenses.filter(l => l.id !== id));
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'OK': return <CheckCircle2 size={14} className="text-emerald-500" />;
      case 'Pendente': return <Clock size={14} className="text-amber-500" />;
      case 'Atrasado': return <AlertCircle size={14} className="text-red-500" />;
      default: return <Clock size={14} className="text-blue-500" />;
    }
  };

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'OK': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Pendente': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Atrasado': return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-blue-50 text-blue-700 border-blue-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Modals Container */}
      {isAddingLicense && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <FileBadge className="text-emerald-600" size={20} />
                Nova Licença Ambiental
              </h3>
              <button onClick={() => setIsAddingLicense(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddLicense} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Tipo de Documento</label>
                <select 
                  required
                  value={newLic.type}
                  onChange={e => setNewLic({...newLic, type: e.target.value})}
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                >
                  <option value="">Selecione...</option>
                  <option>Licença Prévia (LP)</option>
                  <option>Licença de Instalação (LI)</option>
                  <option>Licença de Operação (LO)</option>
                  <option>Autorização de Supressão (ASV)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Número / Protocolo</label>
                <input 
                  required
                  type="text" 
                  value={newLic.number}
                  onChange={e => setNewLic({...newLic, number: e.target.value})}
                  placeholder="Ex: 123/2024"
                  className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Órgão Emissor</label>
                  <input 
                    required
                    type="text" 
                    value={newLic.issuer}
                    onChange={e => setNewLic({...newLic, issuer: e.target.value})}
                    placeholder="IBAMA, CETESB..."
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Vencimento</label>
                  <input 
                    required
                    type="date" 
                    value={newLic.date}
                    onChange={e => setNewLic({...newLic, date: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 mt-4">
                <Save size={18} />
                Salvar Licença
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Licenciamento Ambiental</h2>
          <p className="text-slate-500">Monitoramento de licenças, autorizações e condicionantes vinculadas.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => exportToCSV('licencas_ambientais', licenses)}
            className="p-2 text-slate-600 hover:bg-white rounded-lg border border-slate-200 shadow-sm flex items-center gap-2 transition-all"
          >
            <Download size={18} />
            <span className="text-sm font-bold">Exportar</span>
          </button>
          <button 
            onClick={() => setIsAddingLicense(true)}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <Plus size={20} />
            Nova Licença
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {licenses.map((lic) => {
          const totalConditions = lic.conditions.length;
          const completedConditions = lic.conditions.filter(c => c.status === 'OK').length;
          const progressPercent = totalConditions > 0 ? Math.round((completedConditions / totalConditions) * 100) : 0;

          return (
            <div 
              key={lic.id} 
              className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden shadow-sm ${
                expandedId === lic.id ? 'border-emerald-200 ring-1 ring-emerald-500/5' : 'border-slate-200'
              }`}
            >
              <div className={`h-1.5 w-full ${lic.status === 'critical' || new Date(lic.date) < new Date() ? 'bg-red-500' : 'bg-emerald-500'}`} />
              
              <div className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${lic.status === 'critical' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      <FileBadge size={28} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg">{lic.type}</h3>
                      <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                        <span className="font-medium bg-slate-100 px-2 py-0.5 rounded text-slate-700">{lic.issuer}</span>
                        <span className="font-mono text-xs">{lic.number}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 ml-auto md:ml-0">
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Vencimento</p>
                      <p className={`font-bold text-sm ${new Date(lic.date) < new Date() ? 'text-red-600' : 'text-slate-900'}`}>{lic.date}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => deleteLicense(lic.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Progresso de Condicionantes</span>
                    <span className="text-sm font-bold text-emerald-600">{progressPercent}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full transition-all duration-700 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-50 pt-4">
                  <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <span className="text-xs text-slate-500 font-medium">{completedConditions} OK</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      <span className="text-xs text-slate-500 font-medium">
                        {lic.conditions.filter(c => c.status === 'Pendente').length} Pendentes
                      </span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setExpandedId(expandedId === lic.id ? null : lic.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-emerald-600 hover:bg-emerald-50 transition-all"
                  >
                    {expandedId === lic.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    {expandedId === lic.id ? 'Recolher' : 'Gerenciar'}
                  </button>
                </div>

                {expandedId === lic.id && (
                  <div className="mt-6 space-y-4 animate-in slide-in-from-top-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Condicionantes</h4>
                      <button 
                        onClick={() => setIsAddingCondition(lic.id)}
                        className="text-xs font-bold text-emerald-600 flex items-center gap-1 hover:underline"
                      >
                        <Plus size={14} /> Adicionar
                      </button>
                    </div>

                    {isAddingCondition === lic.id && (
                      <div className="p-4 bg-slate-50 border border-emerald-200 rounded-xl space-y-3">
                        <input 
                          type="text" 
                          placeholder="Descrição da condicionante..."
                          value={newCond.description}
                          onChange={e => setNewCond({...newCond, description: e.target.value})}
                          className="w-full px-3 py-2 text-sm rounded border border-slate-200"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input 
                            type="date"
                            value={newCond.deadline}
                            onChange={e => setNewCond({...newCond, deadline: e.target.value})}
                            className="px-3 py-2 text-sm rounded border border-slate-200"
                          />
                          <button 
                            onClick={() => handleAddCondition(lic.id)}
                            className="bg-emerald-600 text-white text-xs font-bold rounded hover:bg-emerald-700"
                          >
                            Adicionar
                          </button>
                        </div>
                      </div>
                    )}
                    
                    <div className="space-y-2">
                      {lic.conditions.map((cond) => (
                        <div key={cond.id} className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50/50 rounded-xl border border-slate-100 hover:bg-white hover:border-emerald-200 transition-all">
                          <div className="flex items-start gap-3">
                            <div className="mt-1">{getStatusIcon(cond.status)}</div>
                            <div>
                              <p className="text-sm font-semibold text-slate-800">{cond.description}</p>
                              <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-1">
                                <Calendar size={12} /> Prazo: {cond.deadline}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mt-3 sm:mt-0">
                            <select 
                              value={cond.status}
                              onChange={(e) => updateConditionStatus(lic.id, cond.id, e.target.value as any)}
                              className={`text-[10px] font-bold px-2 py-1 rounded-full border outline-none cursor-pointer ${getStatusStyles(cond.status)}`}
                            >
                              <option value="Pendente">Pendente</option>
                              <option value="OK">Concluído (OK)</option>
                              <option value="Em Andamento">Em Andamento</option>
                              <option value="Atrasado">Atrasado</option>
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LicensingView;
