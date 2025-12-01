import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';

const STORAGE_KEY = 'stockData';

const Estoque = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    setItems(arr);
  }, []);

  const handleDelete = (id) => {
    if (!confirm('Remover esse produto do estoque?')) return;
    const updated = items.filter(i => i.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setItems(updated);
  };

  const handleEdit = (id) => {
    // caso tenha rota de edição, redirecione; senão abra a tela de adicionar com query param
    navigate(`/editar-produto/${id}`);
  };

  return (
    <div className="p-6">
      <div className="mb-4">
        <BackButton />
      </div>
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="min-w-full divide-y">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Imagem</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Produto</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Quantidade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Valor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Escola</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Ações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y">
            {(items || []).map(item => (
              <tr key={item.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  {item.img ? (
                    <img src={item.img} alt={item.produto} className="h-12 w-12 object-cover rounded" />
                  ) : (
                    <div className="h-12 w-12 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-400">sem imagem</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">{item.produto}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.quantidade}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.valor}</td>
                <td className="px-6 py-4 whitespace-nowrap">{item.escola?.nome || ''}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(item.id)} className="px-3 py-1 bg-blue-500 text-white rounded text-sm">Editar</button>
                    <button onClick={() => handleDelete(item.id)} className="px-3 py-1 bg-red-500 text-white rounded text-sm">Remover</button>
                  </div>
                </td>
              </tr>
            ))}
            {/* se preferir esconder cabeçalho quando vazio, substitua o componente acima por condicional */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Estoque;