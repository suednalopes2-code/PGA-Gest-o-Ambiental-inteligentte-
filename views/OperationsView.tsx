
import React from 'react';
import { Plus, Tag, Hash, FileText, Calendar, RotateCcw } from 'lucide-react';

const OperationsView = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Inventário de Ativos (Motosserras)</h2>
          <p className="text-slate-500">Controle de equipamentos e Licença de Porte e Uso (LPU).</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm">
          <Plus size={20} />
          Novo Ativo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { model: 'Stihl MS 261', serial: 'SN10928374', invoice: 'NF-9928', lpu: '2024-12-12', status: 'Regular' },
          { model: 'Husqvarna 550 XP', serial: 'SN99281726', invoice: 'NF-1022', lpu: '2024-10-01', status: 'Vencendo' },
          { model: 'Makita EA5600', serial: 'SN88273615', invoice: 'NF-4432', lpu: '2024-05-30', status: 'Atrasado' }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative overflow-hidden">
             <div className={`absolute top-0 right-0 h-full w-1 ${
               item.status === 'Regular' ? 'bg-emerald-500' :
               item.status === 'Vencendo' ? 'bg-amber-500' : 'bg-red-500'
             }`} />
             
             <div className="flex justify-between items-start mb-6">
               <div>
                  <h3 className="font-bold text-slate-900 text-lg">{item.model}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                    <Hash size={12} />
                    Série: {item.serial}
                  </div>
               </div>
               <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                 item.status === 'Regular' ? 'bg-emerald-50 text-emerald-600' :
                 item.status === 'Vencendo' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
               }`}>
                 {item.status}
               </span>
             </div>

             <div className="space-y-4">
               <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                 <div className="flex items-center gap-2 text-xs text-slate-500">
                    <FileText size={14} className="text-slate-400" />
                    <span>NF Compra</span>
                 </div>
                 <span className="text-xs font-bold text-slate-700">{item.invoice}</span>
               </div>

               <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                 <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Calendar size={14} className="text-slate-400" />
                    <span>Validade LPU</span>
                 </div>
                 <span className={`text-xs font-bold ${
                    item.status === 'Atrasado' ? 'text-red-600' : 'text-slate-700'
                 }`}>{item.lpu}</span>
               </div>
             </div>

             <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <button className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-600 transition-colors font-medium">
                  <RotateCcw size={14} />
                  Renovar LPU
                </button>
                <button className="text-xs font-bold text-slate-600 hover:bg-slate-50 px-3 py-1.5 rounded">
                  Ver Ficha
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OperationsView;
