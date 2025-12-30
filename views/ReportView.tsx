
import React, { useState } from 'react';
import { FileText, Download, Printer, Send, Sparkles, Loader2, ClipboardCheck } from 'lucide-react';
import { auditCompliance } from '../services/geminiService';

const ReportView = () => {
  const [report, setReport] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Mock data simulation of all modules for the report
  const currentData = {
    licencas: [
      { tipo: 'LI', status: 'Crítico', vencimento: '2024-12-30' }
    ],
    desvios: [
      { id: '001', status: 'Atrasado', desc: 'Descarte incorreto de pilhas' },
      { id: '002', status: 'Em Prazo', desc: 'Vazamento de óleo' }
    ],
    residuos: [
      { empresa: 'Recicla Tudo', volume: 1200, unidade: 'kg' }
    ],
    educacao: [
      { nome: 'Semana da Água', efetividade: '66%' }
    ]
  };

  const generateReport = async () => {
    setLoading(true);
    const result = await auditCompliance(currentData);
    setReport(result);
    setLoading(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Relatórios de Desempenho</h2>
          <p className="text-slate-500">Sintetize os dados operacionais em documentos técnicos oficiais.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={generateReport}
            disabled={loading}
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            {loading ? 'Sintetizando...' : 'Gerar Relatório com IA'}
          </button>
        </div>
      </div>

      {!report && !loading ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto">
            <FileText size={32} />
          </div>
          <div className="max-w-sm mx-auto">
            <h3 className="text-lg font-bold text-slate-900">Pronto para Consolidar</h3>
            <p className="text-sm text-slate-500">Clique no botão acima para que a inteligência artificial analise seus dados de 2024 e gere um relatório técnico oficial.</p>
          </div>
        </div>
      ) : loading ? (
        <div className="bg-white rounded-3xl p-12 text-center space-y-6 shadow-sm border border-slate-200">
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-emerald-100 border-t-emerald-600 rounded-full animate-spin"></div>
              <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-600" size={32} />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">Analisando Conformidade...</h3>
            <p className="text-slate-500">Avaliando prazos, resíduos e indicadores estratégicos.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-end gap-2 print:hidden">
            <button 
              onClick={handlePrint}
              className="p-2 text-slate-600 hover:bg-white rounded-lg border border-slate-200 shadow-sm flex items-center gap-2 transition-all"
            >
              <Printer size={18} />
              <span className="text-sm font-bold">Imprimir PDF</span>
            </button>
            <button className="p-2 text-slate-600 hover:bg-white rounded-lg border border-slate-200 shadow-sm flex items-center gap-2 transition-all">
              <Download size={18} />
              <span className="text-sm font-bold">Exportar MD</span>
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden print:shadow-none print:border-none">
            <div className="bg-slate-900 p-8 text-white flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold">Relatório Consolidado PGA</h1>
                <p className="text-slate-400 text-sm">Gerado em: {new Date().toLocaleDateString('pt-BR')}</p>
              </div>
              <div className="bg-emerald-500/20 p-3 rounded-xl border border-emerald-500/30">
                <ClipboardCheck className="text-emerald-400" size={32} />
              </div>
            </div>
            
            <div className="p-10 prose prose-slate max-w-none">
              <div className="whitespace-pre-wrap text-slate-700 leading-relaxed font-serif text-lg">
                {report}
              </div>
            </div>

            <div className="bg-slate-50 p-6 border-t border-slate-100 flex justify-center gap-12">
              <div className="text-center">
                <div className="w-32 h-px bg-slate-300 mx-auto mb-2" />
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Responsável Técnico</p>
              </div>
              <div className="text-center">
                <div className="w-32 h-px bg-slate-300 mx-auto mb-2" />
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Gestão Ambiental</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportView;
