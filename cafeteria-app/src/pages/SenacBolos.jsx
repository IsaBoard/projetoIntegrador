import React from 'react';
import { useNavigate } from 'react-router-dom';
import cafeImg from '../assets/img/cafe_senac_logo.png';

/* importe suas imagens reais da pasta src/assets/img/bolos */
import b_de_chocolate from '../assets/img/b_chocolate.png';
import bolo_coco from '../assets/img/b_formigueiro.png';
import bolo_cenoura from '../assets/img/b_ninho.png';
import bolo_laranja from '../assets/img/b_cenoura.png';
import b_formigueiro from '../assets/img/b_laranja.png';
import bolo_ninho from '../assets/img/b_leite_condensado.png';

const products = [
  { id: 'b_de_chocolate', img: b_de_chocolate, label: 'B de chocolate', price: 'R$ 8,50' },
  { id: 'bolo_coco', img: bolo_coco, label: 'Bolo de coco', price: 'R$ 9,00' },
  { id: 'bolo_cenoura', img: bolo_cenoura, label: 'Bolo cenoura', price: 'R$ 7,50' },
  { id: 'bolo_laranja', img: bolo_laranja, label: 'Bolo laranja', price: 'R$ 8,00' },
  { id: 'b_formigueiro', img: b_formigueiro, label: 'B formigueiro', price: 'R$ 8,50' },
  { id: 'bolo_ninho', img: bolo_ninho, label: 'Bolo de Ninho', price: 'R$ 10,00' },
];

const SenacBolos = () => {
  const navigate = useNavigate();
  const iconColor = '#6b4f3b';

  const addToCart = (product) => {
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const idx = cart.findIndex((c) => c.id === product.id);
      if (idx >= 0) {
        cart[idx].qty = (cart[idx].qty || 1) + 1;
      } else {
        cart.push({ ...product, qty: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(cart));
      // feedback simples
      alert(`${product.label} adicionado ao carrinho`);
    } catch (e) {
      console.error('Erro ao adicionar ao carrinho', e);
    }
  };

  return (
    <div className="min-h-screen bg-white p-8 flex justify-center">
      <div className="w-full max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-gray-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
            <span className="text-sm text-[#3b2a24]">Voltar</span>
          </button>

          <div className="flex flex-col items-center">
            <img src={cafeImg} alt="Logo" className="w-28 h-auto mb-2 object-contain" />
            <h1 className="text-2xl font-bold text-[#3b2a24] bg-[#eef6fb] px-6 py-2 rounded-full">Bolos</h1>
          </div>

          {/* Cesta no canto direito -> abre carrinho */}
          <button
            onClick={() => navigate('/carrinho')}
            aria-label="Abrir carrinho"
            className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6h15l-1.5 9h-11z" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
          {products.map((p) => (
            <div key={p.id} className="flex flex-col items-center">
              <button
                onClick={() => { /* detalhe do produto, se quiser */ }}
                className="w-full bg-white rounded-xl shadow-sm hover:shadow-lg transition p-4"
                aria-label={p.label}
              >
                <div className="w-full h-56 md:h-48 lg:h-60 flex items-center justify-center overflow-hidden rounded-lg bg-gray-50">
                  <img src={p.img} alt={p.label} className="max-w-full max-h-full object-cover" />
                </div>
              </button>

              <div className="mt-3 bg-[#eef6fb] text-[#3b2a24] text-sm font-medium rounded-md px-4 py-2">
                {p.label}
              </div>

              <div className="mt-2 text-[#3b2a24] font-semibold">{p.price}</div>

              <button
                onClick={() => addToCart(p)}
                className="mt-3 bg-[#eef6fb] text-black text-sm font-medium rounded-md px-6 py-2 hover:opacity-90 transition"
                aria-label={`Adicionar ${p.label} ao carrinho`}
              >
                Adicionar ao carrinho
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SenacBolos;