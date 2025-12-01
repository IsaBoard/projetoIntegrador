import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const SAMPLE_KEY = 'entries'; // opcional: fonte real pode ser localStorage/API

const parseCurrency = (s='R$ 0,00') => parseFloat(String(s).replace(/\s/g,'').replace('R$','').replace(/\./g,'').replace(',','.'))||0;
const formatCurrency = v => Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const Relatorios = () => {
  const navigate = useNavigate();
  const entries = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem(SAMPLE_KEY) || '[]');
    } catch { return []; }
  }, []);

  const total = entries.reduce((acc,e) => acc + (parseCurrency(e.valor)||0), 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white p-5 rounded shadow">
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            title="Voltar"
            className="inline-flex items-center gap-2 py-1 px-2 rounded hover:bg-gray-100"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm text-gray-700">Voltar</span>
          </button>
          <h2 className="text-lg font-semibold">Relatórios</h2>
        </div>

        <div className="mb-4">
          <div className="text-sm text-gray-600">Total de vendas (amostra):</div>
          <div className="text-2xl font-bold text-[#3b2a24]">{formatCurrency(total)}</div>
        </div>

        <div className="overflow-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-gray-600 border-b">
              <tr>
                <th className="py-2 px-3">Produto</th>
                <th className="py-2 px-3">Quantidade</th>
                <th className="py-2 px-3">Valor</th>
              </tr>
            </thead>
            <tbody>
              {entries.length === 0 ? (
                <tr><td colSpan="3" className="py-4 px-3 text-gray-500">Sem dados de vendas.</td></tr>
              ) : entries.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="py-2 px-3">{r.produto}</td>
                  <td className="py-2 px-3">{r.quantidade}</td>
                  <td className="py-2 px-3">{r.valor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Relatorios;