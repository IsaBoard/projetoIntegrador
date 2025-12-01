// src/pages/WelcomePage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
const WelcomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center flex items-center justify-center">
      <div className="bg-white/90 p-8 rounded-xl shadow-lg max-w-md text-center">
        <h1 className="text-2xl font-bold text-[#6b4f3b] mb-4">Seja bem-vindo(a)!</h1>
        <p className="text-gray-700 mb-6 leading-relaxed">
          Entre e sinta o aroma. Sua pausa perfeita começa aqui.<br />
          Oferecemos o melhor café, acompanhado de deliciosos lanches.<br />
          Um lugar aconchegante para relaxar, saborear e desfrutar.<br />
          Esperamos por você!
        </p>
        <div className="flex flex-col gap-4">
          <button
            onClick={() => navigate('/login')}
            className="bg-[#6b4f3b] text-white py-2 px-4 rounded hover:bg-[#8b6f5a] transition"
          >
            Entrar como Aluno
          </button>
          <button
            onClick={() => navigate('/login')}
            className="bg-[#6b4f3b] text-white py-2 px-4 rounded hover:bg-[#8b6f5a] transition"
          >
            Entrar como Adm
          </button>
          <button
            onClick={() => navigate('/register')}
            className="border-2 border-[#6b4f3b] text-[#6b4f3b] py-2 px-4 rounded hover:bg-[#6b4f3b] hover:text-white transition"
          >
            Criar Conta
          </button>
        </div>
      </div>
    </div>
  );
};
export default WelcomePage;
 