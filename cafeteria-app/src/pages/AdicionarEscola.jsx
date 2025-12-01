import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';

const SCHOOLS_KEY = 'schools';

const AdicionarEscola = () => {
  const navigate = useNavigate();
  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');

  const save = () => {
    if (!nome.trim()) { alert('Nome obrigatório'); return; }
    const raw = localStorage.getItem(SCHOOLS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    arr.unshift({ id: `${nome}_${Date.now()}`, nome: nome.trim(), endereco: endereco.trim() });
    localStorage.setItem(SCHOOLS_KEY, JSON.stringify(arr));
    alert('Escola adicionada');
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
        <div className="flex items-center justify-between mb-3">
          <BackButton />
          <h2 className="text-lg font-semibold">Adicionar Escola</h2>
        </div>
        <input className="w-full mb-2 p-2 border rounded" placeholder="Nome da escola" value={nome} onChange={(e)=>setNome(e.target.value)} />
        <input className="w-full mb-3 p-2 border rounded" placeholder="Endereço" value={endereco} onChange={(e)=>setEndereco(e.target.value)} />
        <div className="flex gap-2">
          <button onClick={save} className="flex-1 py-2 bg-[#3b2a24] text-white rounded">Salvar</button>
          <button onClick={() => navigate(-1)} className="flex-1 py-2 bg-gray-100 rounded">Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default AdicionarEscola;