// src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackButton from '../components/BackButton';
import { supabase } from '../service/supabase';
import cafeImg from '../assets/img/saco-de-cafe.png';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });

      if (error) {
        console.error('signUp error:', error);
        setMessage(error.message);
        return;
      }

      let userId = data?.user?.id ?? null;

      // fallback: se signUp não retornou user (ex: confirmação por e-mail),
      // tenta obter usuário atual (após login automático)
      if (!userId) {
        const { data: userData, error: getUserErr } = await supabase.auth.getUser();
        if (getUserErr) {
          console.warn('getUser after signUp failed:', getUserErr);
        } else {
          userId = userData?.user?.id ?? null;
        }
      }

      if (!userId) {
        console.warn('User ID não disponível após signUp; perfil será criado após confirmação de e-mail.');
        setMessage('Cadastro iniciado. Verifique seu e-mail para confirmar a conta.');
        setLoading(false);
        return;
      }

      const profile = {
        id_user: userId,
        first_name: firstName.trim() || null,
        last_name: lastName.trim() || null,
        telefone: phone.trim() || null,
        email: email.trim() || null,
      };

      const { data: upsertData, error: profileError } = await supabase
        .from('perfil') // usar o nome correto da tabela no seu banco
        .upsert([profile], { returning: 'minimal' });

      if (profileError) {
        console.error('Erro ao salvar perfil (profileError):', profileError);
        // mostra mensagem mais completa para depuração
        setMessage(`Falha ao salvar perfil: ${profileError.message || profileError.code || 'erro desconhecido'}`);
      } else {
        console.log('Perfil salvo com sucesso:', upsertData);
        setMessage('Cadastro realizado! Redirecionando...');
        // limpa campos e redireciona
        setFirstName(''); setLastName(''); setEmail(''); setPhone(''); setPassword('');
        setTimeout(() => navigate('/'), 1200);
      }
    } catch (err) {
      console.error('Erro inesperado no handleRegister:', err);
      setMessage('Erro no cadastro. Veja o console para detalhes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-4xl flex flex-col md:flex-row bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Lado esquerdo com logo e mensagem */}
        <div className="md:w-1/2 bg-[#f5f5f5] p-8 flex flex-col items-center justify-center text-center">
          <img
            src={cafeImg}
            alt="Logo Café"
            className="w-24 h-24 mb-4 object-contain"
          />
          <h2 className="text-2xl font-bold mb-4">SESC | SENAC</h2>
          <p className="text-gray-600 leading-relaxed">
            Seja bem-vindo(a)!<br />
            Entre e sinta o aroma. Sua pausa perfeita começa aqui.
          </p>
        </div>
        {/* Lado direito com formulário */}
        <div className="md:w-1/2 p-8">
          <BackButton to="/" />
          <form onSubmit={handleRegister} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Nome"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#6b4f3b]"
            />
            <input
              type="text"
              placeholder="Sobrenome"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#6b4f3b]"
            />
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#6b4f3b]"
            />
            <input
              type="tel"
              placeholder="Número"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#6b4f3b]"
            />
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#6b4f3b]"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-[#6b4f3b] text-white py-2 rounded hover:bg-[#8b6f5a] transition disabled:opacity-50"
            >
              {loading ? 'Cadastrando...' : 'Cadastrar'}
            </button>
            {message && <p className="text-center text-sm text-red-500">{message}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;
