
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { ShieldCheck, AlertCircle, Clock, CheckCircle2, Building2 } from 'lucide-react';

const stats = [
  { label: 'Licenças Ativas', value: 12, icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Condicionantes Pendentes', value: 5, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Desvios Abertos', value: 3, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  { label: 'Programas Concluídos', value: 8, icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
];

const programData = [
  { name: 'Emissão', planned: 10, actual: 8 },
  { name: 'Resíduos', planned: 15, actual: 14 },
  { name: 'Recup. Áreas', planned: 5, actual: 2 },
  { name: 'Educação', planned: 20, actual: 18 },
];

const deviationData = [
  { name: 'Concluído', value: 12, color: '#10b981' },
  { name: 'Em Prazo', value: 5, color: '#f59e0b' },
  { name: 'Atrasado', value: 2, color: '#ef4444' },
];

const DashboardView = () => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">Visão Geral do PGA</h2>
        <p className="text-slate-500">Acompanhe o desempenho ambiental e conformidade legal.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`${stat.bg} ${stat.color} p-3 rounded-lg`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Compliance Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Execução de Campanhas</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={programData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="planned" name="Planejado" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" name="Executado" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Deviations Status */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Status de Desvios</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deviationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deviationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Alertas Próximos */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Alertas Críticos de Vencimento</h3>
        <div className="space-y-4">
          {[
            { item: 'Licença de Operação #1234', date: 'Em 15 dias', type: 'error', icon: AlertCircle },
            { item: 'Fornecedor: EcoDestino S.A.', date: 'Em 28 dias', type: 'error', icon: Building2 },
            { item: 'LPU Motosserra Stihl 01', date: 'Em 45 dias', type: 'warning', icon: Clock },
            { item: 'Fornecedor: LimpBem Ltda', date: 'Em 55 dias', type: 'warning', icon: Building2 },
            { item: 'CADRI - Destinação Plásticos', date: 'Em 90 dias', type: 'info', icon: ShieldCheck }
          ].map((alert, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-lg ${
                  alert.type === 'error' ? 'bg-red-50 text-red-600' : 
                  alert.type === 'warning' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  <alert.icon size={16} />
                </div>
                <span className="text-sm font-medium text-slate-700">{alert.item}</span>
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded ${
                alert.type === 'error' ? 'bg-red-50 text-red-600' : 
                alert.type === 'warning' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
              }`}>
                {alert.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
