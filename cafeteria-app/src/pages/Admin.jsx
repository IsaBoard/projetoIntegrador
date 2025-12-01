import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const sampleEntries = [
  { produto: 'cafe', quantidade: 50, valor: 'R$ 250,00' },
  { produto: 'pao', quantidade: 30, valor: 'R$ 150,00' },
  { produto: 'bolo', quantidade: 20, valor: 'R$ 100,00' },
  { produto: 'esfiha', quantidade: 15, valor: 'R$ 75,00' },
  { produto: 'pao_de_queijo', quantidade: 40, valor: 'R$ 200,00' },
  { produto: 'misto', quantidade: 25, valor: 'R$ 125,00' },
  { produto: 'porc', quantidade: 1, valor: 'R$ 5,00' },
];

const sampleStock = [
  { produto: 'cafe', quantidade: 50 },
  { produto: 'pao', quantidade: 30 },
  { produto: 'bolo', quantidade: 20 },
  { produto: 'esfiha', quantidade: 15 },
  { produto: 'soda', quantidade: 40 },
  { produto: 'misto', quantidade: 25 },
  { produto: 'porc', quantidade: 1 },
];

const parseCurrency = (s = 'R$ 0,00') => {
  const str = String(s || 'R$ 0,00');
  const n = str.replace(/\s/g, '').replace('R$', '').replace(/\./g, '').replace(',', '.');
  return parseFloat(n) || 0;
};

const formatCurrency = (v = 0) =>
  Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const Admin = () => {
  const navigate = useNavigate();
  const [entries] = useState(sampleEntries);
  const [stock] = useState(sampleStock);
  const lowThreshold = 20;

  const totalVendas = useMemo(() => {
    return entries.reduce((acc, e) => acc + parseCurrency(e.valor), 0);
  }, [entries]);

  const lowStock = useMemo(() => stock.filter((s) => s.quantidade < lowThreshold), [stock]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-800">Painel Administrador</h1>

          {/* Casinha (home) que volta para WelcomePage */}
          <button
            onClick={() => navigate('/')}
            aria-label="Ir para WelcomePage"
            title="Voltar para WelcomePage"
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b2a24" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9.5L12 3l9 6.5" />
              <path d="M9 22V12h6v10" />
            </svg>
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Total de Vendas */}
          <div className="col-span-1 bg-white rounded-lg shadow p-5 border border-gray-100">
            <h2 className="text-sm text-gray-500 mb-2">Total de Vendas por Dia</h2>
            <div className="text-2xl font-bold text-[#3b2a24]">{formatCurrency(totalVendas)}</div>
          </div>

          {/* Tabela de Entradas */}
          <div className="col-span-2 bg-white rounded-lg shadow p-5 border border-gray-100">
            <h2 className="text-sm text-gray-500 mb-3">Tabela de Entradas</h2>
            <div className="overflow-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-xs text-gray-600 border-b">
                    <th className="py-2 px-3">Produto</th>
                    <th className="py-2 px-3">Quantidade</th>
                    <th className="py-2 px-3">Valor</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((row) => (
                    <tr key={row.produto} className="hover:bg-gray-50">
                      <td className="py-2 px-3 text-gray-700">{row.produto}</td>
                      <td className="py-2 px-3 text-gray-700">{row.quantidade}</td>
                      <td className="py-2 px-3 text-gray-700">{row.valor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Resumo de Estoque */}
          <div className="bg-white rounded-lg shadow p-5 border border-gray-100">
            <h3 className="text-sm text-gray-500 mb-3">Resumo de Estoque</h3>
            <div className="overflow-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-xs text-gray-600 border-b">
                    <th className="py-2 px-3">Produto</th>
                    <th className="py-2 px-3">Quantidade</th>
                  </tr>
                </thead>
                <tbody>
                  {stock.map((s) => (
                    <tr key={s.produto} className={s.quantidade < lowThreshold ? 'bg-yellow-50' : ''}>
                      <td className="py-2 px-3 text-gray-700">{s.produto}</td>
                      <td className="py-2 px-3 text-gray-700">{s.quantidade} unidades</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Alertas de Estoque */}
          <div className="bg-white rounded-lg shadow p-5 border border-gray-100">
            <h3 className="text-sm text-gray-500 mb-3">Alertas de Estoque</h3>
            {lowStock.length === 0 ? (
              <div className="text-sm text-gray-600">Sem alertas.</div>
            ) : (
              <ul className="text-sm space-y-2">
                {lowStock.map((s) => (
                  <li key={s.produto} className="text-red-600">
                    • {s.produto} abaixo de {lowThreshold} unidades ({s.quantidade} un.)
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Ações */}
          <div className="bg-white rounded-lg shadow p-5 border border-gray-100">
            <h3 className="text-sm text-gray-500 mb-3">Ações</h3>
            <div className="flex flex-col gap-3">
              <button onClick={() => navigate('/estoque')} className="w-full py-2 rounded bg-[#eef6fb] text-[#3b2a24] font-medium">Ver Estoque</button>
              <button onClick={() => navigate('/produto')} className="w-full py-2 rounded bg-[#eef6fb] text-[#3b2a24] font-medium">Adicionar Produto</button>
              <button onClick={() => navigate('/escola')} className="w-full py-2 rounded bg-[#eef6fb] text-[#3b2a24] font-medium">Adicionar Escola</button>
              <button onClick={() => navigate('/relatorios')} className="w-full py-2 rounded bg-[#eef6fb] text-[#3b2a24] font-medium">Ver Relatórios</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;