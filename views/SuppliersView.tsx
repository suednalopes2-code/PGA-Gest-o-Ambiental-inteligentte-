
import React from 'react';
import { Plus, Search, Building2, Calendar, FileCheck, ShieldAlert, AlertTriangle, Clock } from 'lucide-react';

// Helper for date calculation
const getDaysRemaining = (dateStr: string) => {
  const expiry = new Date(dateStr);
  const now = new Date();
  const diffTime = expiry.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const SuppliersView = () => {
  const suppliers = [
    { name: 'EcoDestino S.A.', service: 'Transporte de Resíduos', issuer: 'IBAMA', license: 'LO 223/2021', expiry: '2024-04-10' },
    { name: 'LimpBem Ltda', service: 'Limpeza Industrial', issuer: 'CETESB', license: 'AUT 88/2023', expiry: '2024-05-15' },
    { name: 'TerraVerde', service: 'Poda e Supressão', issuer: 'Prefeitura', license: 'PODA-99', expiry: '2024-06-20' },
    { name: 'GeoAudit', service: 'Monitoramento', issuer: 'Órgão Estadual', license: 'MON-1022', expiry: '2025-10-30' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Gestão de Fornecedores</h2>
          <p className="text-slate-500">Controle de prestadores de serviços e suas habilitações ambientais.</p>
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm">
          <Plus size={20} />
          Cadastrar Fornecedor
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar por nome ou tipo de serviço..." 
              className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                <th className="px-6 py-4">Empresa / Serviço</th>
                <th className="px-6 py-4">Órgão Licenciador</th>
                <th className="px-6 py-4">Nº Licença</th>
                <th className="px-6 py-4">Validade</th>
                <th className="px-6 py-4">Status / Alerta</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {suppliers.map((s, i) => {
                const days = getDaysRemaining(s.expiry);
                let statusColor = 'bg-emerald-100 text-emerald-700';
                let statusLabel = 'Regular';
                let icon = null;

                if (days <= 0) {
                  statusColor = 'bg-red-100 text-red-700';
                  statusLabel = 'Vencido';
                  icon = <ShieldAlert size={14} />;
                } else if (days <= 30) {
                  statusColor = 'bg-red-50 text-red-600 border border-red-100';
                  statusLabel = `Vence em ${days}d`;
                  icon = <AlertTriangle size={14} />;
                } else if (days <= 60) {
                  statusColor = 'bg-amber-50 text-amber-600 border border-amber-100';
                  statusLabel = `Atenção: ${days}d`;
                  icon = <Clock size={14} />;
                } else if (days <= 90) {
                  statusColor = 'bg-blue-50 text-blue-600 border border-blue-100';
                  statusLabel = `Informativo: ${days}d`;
                }

                return (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                          <Building2 size={16} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{s.name}</p>
                          <p className="text-xs text-slate-500">{s.service}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium">{s.issuer}</td>
                    <td className="px-6 py-4 font-mono text-xs">{s.license}</td>
                    <td className="px-6 py-4 text-slate-600">{s.expiry}</td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${statusColor}`}>
                        {icon}
                        {statusLabel}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 group-hover:text-emerald-600 font-bold text-xs">Editar</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SuppliersView;
