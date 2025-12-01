import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import cafeImg from '../assets/img/cafe_senac_logo.png';
import bebidasImg from '../assets/img/bebidas.png';
import bolosImg from '../assets/img/bolos.png';
import salgadosImg from '../assets/img/salgados.png';

const CafeSenac = () => {
  const navigate = useNavigate();
  const iconColor = '#6b4f3b';

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="relative w-full max-w-md">
        {/* seta voltar no canto superior esquerdo -> volta para HomeSelection */}
        <button
          onClick={() => navigate('/home')}
          aria-label="Voltar para HomeSelection"
          className="absolute top-4 left-4 flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </button>

        {/* casinha no canto superior direito -> página inicial */}
        <button
          onClick={() => navigate('/')}
          aria-label="Ir para Home"
          className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9.5L12 3l9 6.5" />
            <path d="M9 22V12h6v10" />
          </svg>
        </button>

        {/* logo central */}
        <div className="flex flex-col items-center mb-6">
          <img src={cafeImg} alt="Logo Café" className="w-50 h-auto mb-3 object-contain" />
        </div>

        {/* botões empilhados (Senac) */}
        <div className="flex flex-col items-center gap-4">          
          <button
            onClick={() => navigate('/senac/bebidas')}
            className="w-72 sm:w-80 bg-[#eef6fb] hover:bg-[#eef6fb] rounded-lg shadow-md p-6 flex flex-col items-center gap-3 transition"
            aria-label="Bebidas SENAC"
          >
            <img src={bebidasImg} alt="Bebidas" className="w-16 h-16 object-contain" />
            <span className="text-sm font-semibold text-[#3b2a24]">Bebidas</span>
          </button>

          <button
            onClick={() => navigate('/senac/bolos')}
            className="w-72 sm:w-80 bg-[#eef6fb] hover:bg-[#eef6fb] rounded-lg shadow-md p-6 flex flex-col items-center gap-3 transition"
            aria-label="Bolos SENAC"
          >
            <img src={bolosImg} alt="Bolos" className="w-16 h-16 object-contain" />
            <span className="text-sm font-semibold text-[#3b2a24]">Bolos</span>
          </button>

          <button
            onClick={() => navigate('/senac/salgados')}
            className="w-72 sm:w-80 bg-[#eef6fb] hover:bg-[#eef6fb] rounded-lg shadow-md p-6 flex flex-col items-center gap-3 transition"
            aria-label="Salgados SENAC"
          >
            <img src={salgadosImg} alt="Salgados" className="w-16 h-16 object-contain" />
            <span className="text-sm font-semibold text-[#3b2a24]">Salgados</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CafeSenac;