
import React, { useState } from 'react';
import { Plus, Search, Trash2, AlertCircle, FileText, CheckCircle2, X, ClipboardCheck } from 'lucide-react';
import { WasteRecord } from '../types';

const WasteView = () => {
  const [activeTab, setActiveTab] = useState<'waste' | 'deviations'>('waste');
  const [isAddingWaste, setIsAddingWaste] = useState(false);
  
  // Form State
  const [newMtr, setNewMtr] = useState('');
  const [mtrError, setMtrError] = useState('');

  const validateMtr = (value: string) => {
    // Padrão SINIR: 12 dígitos numéricos
    const mtrRegex = /^\d{12}$/;
    if (!mtrRegex.test(value)) {
      setMtrError('O MTR deve conter exatamente 12 dígitos numéricos.');
      return false;
    }
    setMtrError('');
    return true;
  };

  const handleMtrChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 12);
    setNewMtr(value);
    if (value.length > 0) validateMtr(value);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Resíduos & Desvios</h2>
          <p className="text-slate-500">Rastreabilidade de destinação final e controle de não conformidades.</p>
        </div>
        <button 
          onClick={() => activeTab === 'waste' ? setIsAddingWaste(true) : null}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm"
        >
          <Plus size={20} />
          {activeTab === 'waste' ? 'Novo Registro de Resíduo' : 'Novo Desvio'}
        </button>
      </div>

      <div className="flex gap-4 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('waste')}
          className={`pb-3 px-2 text-sm font-medium transition-colors relative ${
            activeTab === 'waste' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          Destinação de Resíduos
          {activeTab === 'waste' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600" />}
        </button>
        <button 
          onClick={() => setActiveTab('deviations')}
          className={`pb-3 px-2 text-sm font-medium transition-colors relative ${
            activeTab === 'deviations' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          Controle de Desvios
          {activeTab === 'deviations' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600" />}
        </button>
      </div>

      {activeTab === 'waste' ? (
        <div className="space-y-4">
          {/* Form Overlay/Section */}
          {isAddingWaste && (
            <div className="bg-white p-6 rounded-xl border-2 border-emerald-500 shadow-lg animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <ClipboardCheck className="text-emerald-600" size={20} />
                  Cadastrar Manifesto de Transporte (MTR)
                </h3>
                <button onClick={() => setIsAddingWaste(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={20} />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Número do MTR (SINIR)</label>
                  <input 
                    type="text" 
                    value={newMtr}
                    onChange={handleMtrChange}
                    placeholder="000000000000"
                    className={`w-full px-4 py-2 rounded-lg border ${mtrError ? 'border-red-500 bg-red-50' : 'border-slate-200'} focus:outline-none focus:ring-2 focus:ring-emerald-500/20`}
                  />
                  {mtrError && <p className="text-[10px] text-red-500 font-medium">{mtrError}</p>}
                </div>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Empresa Destinatária</label>
                  <input type="text" placeholder="Nome da empresa" className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Tipo de Resíduo</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
                    <option>Papel/Papelão</option>
                    <option>Plástico</option>
                    <option>Óleo (Classe I)</option>
                    <option>Orgânico</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button onClick={() => setIsAddingWaste(false)} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                  Cancelar
                </button>
                <button 
                  disabled={!!mtrError || newMtr.length === 0}
                  className="px-6 py-2 bg-emerald-600 text-white text-sm font-bold rounded-lg hover:bg-emerald-700 transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Salvar Registro
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                    <th className="px-6 py-4">Destinatário</th>
                    <th className="px-6 py-4">MTR (Manifesto)</th>
                    <th className="px-6 py-4">CADRI</th>
                    <th className="px-6 py-4">Tipo de Resíduo</th>
                    <th className="px-6 py-4 text-right">Volume</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {[
                    { company: 'Recicla Tudo', mtr: '202400123992', cadri: '123/24', type: 'Plásticos (Reciclável)', vol: 1200, unit: 'kg' },
                    { company: 'Soluções Verdes', mtr: '202400124005', cadri: '45/24', type: 'Óleo Usado (Classe I)', vol: 200, unit: 'L' },
                    { company: 'Terra Fértil', mtr: '202400124110', cadri: 'N/A', type: 'Podas (Orgânico)', vol: 3, unit: 'ton' }
                  ].map((r, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-900">{r.company}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-emerald-700 font-mono text-xs font-bold bg-emerald-50 px-2 py-1 rounded w-fit">
                          <FileText size={12} />
                          {r.mtr}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-slate-500">{r.cadri}</td>
                      <td className="px-6 py-4">
                        <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-xs">{r.type}</span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-700">{r.vol} {r.unit}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-red-500 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {[
            { id: '001', date: '2024-03-01', desc: 'Descarte incorreto de pilhas em lixo comum.', deadline: '2024-03-05', status: 'Atrasado', action: 'Treinamento de separação na fonte.' },
            { id: '002', date: '2024-03-10', desc: 'Vazamento de óleo em gerador auxiliar.', deadline: '2024-03-15', status: 'Em Prazo', action: 'Troca de selo mecânico e limpeza de contenção.' },
            { id: '003', date: '2024-02-20', desc: 'Falta de sinalização no abrigo de resíduos.', deadline: '2024-02-25', status: 'Concluído', action: 'Instalação de placas conforme norma.' }
          ].map((d, i) => (
            <div 
              key={i} 
              className={`bg-white p-6 rounded-xl border border-slate-200 shadow-sm border-l-4 transition-all hover:shadow-md ${
                d.status === 'Concluído' ? 'border-l-emerald-500' :
                d.status === 'Em Prazo' ? 'border-l-amber-500' : 'border-l-red-500'
              }`}
            >
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">Nº {d.id}</span>
                    <h3 className="font-bold text-slate-900">{d.desc}</h3>
                  </div>
                  <p className="text-sm text-slate-500 mb-4">
                    <span className="font-semibold text-slate-700">Plano de Ação:</span> {d.action}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <FileText size={14} />
                      Abertura: {d.date}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <AlertCircle size={14} />
                      Prazo: {d.deadline}
                    </div>
                  </div>
                </div>
                <div className="flex lg:flex-col justify-between items-end gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                    d.status === 'Concluído' ? 'bg-emerald-100 text-emerald-700' :
                    d.status === 'Em Prazo' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {d.status}
                  </span>
                  <button className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors shadow-sm">
                    Atualizar Status
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WasteView;
