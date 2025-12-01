// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';
import { supabase } from '../service/supabase';
import cafeImg from '../assets/img/saco-de-cafe.png';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    // Entrada direta para administrador com email e senha fixos
    if (email === 'email@adm.com' && password === '1234') {
      navigate('/admin', { replace: true });
      return;
    }

    // fluxo normal de autenticação via supabase
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error(error.message);
      setMessage(error.message);
      return;
    }

    // login normal
    console.log('Login realizado com sucesso!', data);
    setMessage('Login realizado com sucesso!');
    navigate('/home', { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-sm p-8 bg-white shadow-md rounded-lg">
        <BackButton to="/" />
        <div className="flex flex-col items-center mb-6">
          <img
            src={cafeImg}
            alt="Logo Café"
            className="w-16 h-16 object-contain mb-4"
          />
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#6b4f3b]"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#6b4f3b]"
            required
          />

          <button
            type="submit"
            className="bg-[#6b4f3b] text-white py-2 rounded hover:bg-[#8b6f5a] transition"
          >
            Confirmar
          </button>

          {message && (
            <p className="text-center text-sm text-red-500">{message}</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default LoginPage;