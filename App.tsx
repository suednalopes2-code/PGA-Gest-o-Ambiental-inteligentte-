
import React, { useState, useMemo } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Target, 
  FileText, 
  Users, 
  Wrench, 
  Trash2, 
  GraduationCap, 
  Menu,
  X,
  Sparkles,
  Bell,
  AlertTriangle,
  Info,
  Clock,
  ClipboardList
} from 'lucide-react';

import DashboardView from './views/DashboardView';
import ObjectivesView from './views/ObjectivesView';
import LicensingView from './views/LicensingView';
import SuppliersView from './views/SuppliersView';
import OperationsView from './views/OperationsView';
import WasteView from './views/WasteView';
import EducationView from './views/EducationView';
import ReportView from './views/ReportView';

// Helper for date calculation
const getDaysRemaining = (dateStr: string) => {
  const expiry = new Date(dateStr);
  const now = new Date();
  const diffTime = expiry.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      active 
        ? 'bg-emerald-600 text-white shadow-md' 
        : 'text-slate-600 hover:bg-slate-100'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const AppLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const location = useLocation();

  const supplierAlerts = useMemo(() => [
    { name: 'EcoDestino S.A.', expiry: '2024-04-10', type: 'Transporte' },
    { name: 'LimpBem Ltda', expiry: '2024-05-15', type: 'Limpeza' },
    { name: 'TerraVerde', expiry: '2024-06-20', type: 'Poda' }
  ].map(s => ({ ...s, days: getDaysRemaining(s.expiry) }))
   .filter(s => s.days <= 90), []);

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/objectives', icon: Target, label: 'Estratégico' },
    { to: '/licensing', icon: FileText, label: 'Licenciamento' },
    { to: '/suppliers', icon: Users, label: 'Fornecedores' },
    { to: '/operations', icon: Wrench, label: 'Operacional' },
    { to: '/waste', icon: Trash2, label: 'Resíduos & Desvios' },
    { to: '/education', icon: GraduationCap, label: 'Educação' },
    { to: '/reports', icon: ClipboardList, label: 'Relatórios Finais' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 lg:translate-x-0 lg:static ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">P</div>
            <div>
              <h1 className="font-bold text-slate-900 leading-tight">PGA Digital</h1>
              <p className="text-xs text-slate-500">Gestão Ambiental</p>
            </div>
          </div>
          <nav className="flex-1 px-4 space-y-1">
            {navItems.map(item => <SidebarItem key={item.to} {...item} active={location.pathname === item.to} />)}
          </nav>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-40">
          <button className="lg:hidden text-slate-600 p-2" onClick={() => setSidebarOpen(true)}>
            <Menu size={24} />
          </button>
          
          <div className="flex items-center gap-6">
             <div className="relative">
                <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="relative p-2 text-slate-400 hover:text-emerald-600 transition-colors bg-slate-50 rounded-full">
                  <Bell size={20} />
                  {supplierAlerts.length > 0 && <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">{supplierAlerts.length}</span>}
                </button>
                {isNotifOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden">
                    <div className="p-4 border-b border-slate-100 bg-slate-50">
                      <h3 className="text-sm font-bold text-slate-900">Alertas de Validade</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {supplierAlerts.map((alert, i) => (
                        <div key={i} className="p-4 border-b border-slate-50 flex gap-3">
                          <div className={`p-1.5 rounded-lg h-fit ${alert.days <= 30 ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'}`}><Clock size={14} /></div>
                          <div>
                            <p className="text-xs font-bold text-slate-900">{alert.name}</p>
                            <p className="text-[10px] text-slate-500">Vence em {alert.expiry}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
             </div>
             <img src="https://picsum.photos/40/40" alt="Avatar" className="w-10 h-10 rounded-full border border-slate-200" />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <Routes>
            <Route path="/" element={<DashboardView />} />
            <Route path="/objectives" element={<ObjectivesView />} />
            <Route path="/licensing" element={<LicensingView />} />
            <Route path="/suppliers" element={<SuppliersView />} />
            <Route path="/operations" element={<OperationsView />} />
            <Route path="/waste" element={<WasteView />} />
            <Route path="/education" element={<EducationView />} />
            <Route path="/reports" element={<ReportView />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <HashRouter>
      <AppLayout />
    </HashRouter>
  );
}
