import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomeSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center justify-center gap-6">
        <h1 className="text-2xl font-bold mb-4 text-[#000000]">Escolha a Cafeteria</h1>

        <div className="flex gap-4">
          <button
            onClick={() => navigate('/sesc')}
            className="px-6 py-3 bg-[#eef6fb] text-black rounded-md shadow hover:bg-[#eef6fb] transition text-lg font-medium"
            aria-label="Abrir cafeteria SESC"
          >
            Cafeteria SESC
          </button>

          <button
            onClick={() => navigate('/senac')}
            className="px-6 py-3 bg-[#eef6fb] text-black rounded-md shadow hover:bg-[#eef6fb] transition text-lg font-medium"
            aria-label="Abrir cafeteria SENAC"
          >
            Cafeteria SENAC
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeSelection;