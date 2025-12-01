import React from 'react';
import { useNavigate } from 'react-router-dom';

import cafeImg from '../assets/img/cafe_senac_logo.png';

/* imagens dos produtos - ajuste nomes se necessário */
import coca1 from '../assets/img/coca1.png';
import coca2 from '../assets/img/coca2.png';
import agua_coco from '../assets/img/agua_coco.png';
import agua_sem_gas from '../assets/img/agua_sem_gas.webp';
import agua_com_gas from '../assets/img/agua_com_gas.png';
import capuccino from '../assets/img/capuccino.jpg';
import capu_italiano from '../assets/img/capu_italiano.webp';
import choc_quente from '../assets/img/choc_quente.webp';
import frapuccino from '../assets/img/frapuccino.webp';
import cafe_normal from '../assets/img/cafe_normal.jpg';
import expresso from '../assets/img/expresso.png';
import mocha from '../assets/img/mocha.png';
import latte from '../assets/img/latte.webp';

const products = [
  { id: 'coca1', img: coca1, label: 'Coca Cola L.', price: 'R$ 7,00' },
  { id: 'coca2', img: coca2, label: 'Coca Cola Z.', price: 'R$ 7,00' },
  { id: 'agua_coco', img: agua_coco, label: 'Água de coco', price: 'R$ 8,00' },
  { id: 'agua_sem_gas', img: agua_sem_gas, label: 'Água sem gás', price: 'R$ 4,00' },
  { id: 'agua_com_gas', img: agua_com_gas, label: 'Água com gás', price: 'R$ 4,00' },
  { id: 'capuccino', img: capuccino, label: 'Capuccino', price: 'R$ 10,00' },
  { id: 'capu_italiano', img: capu_italiano, label: 'Capu. italiano', price: 'R$ 11,00' },
  { id: 'choc_quente', img: choc_quente, label: 'Choc quente', price: 'R$ 9,00' },
  { id: 'frapuccino', img: frapuccino, label: 'Frapuccino', price: 'R$ 12,00' },
  { id: 'cafe_normal', img: cafe_normal, label: 'Café normal', price: 'R$ 5,00' },
  { id: 'expresso', img: expresso, label: 'Expresso', price: 'R$ 4,50' },
  { id: 'mocha', img: mocha, label: 'Mocha', price: 'R$ 11,00' },
  { id: 'latte', img: latte, label: 'Latte', price: 'R$ 10,00' },
];

const SenacBebidas = () => {
  const navigate = useNavigate();
  const iconColor = '#6b4f3b';

  const addToCart = (product) => {
    try {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      // se já existe o produto, incrementa quantidade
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
    <div className="min-h-screen bg-white flex items-start justify-center p-4">
      <div className="relative w-full max-w-md">
        {/* seta voltar no canto superior esquerdo -> volta para CafeSenac (/senac) */}
        <button
          onClick={() => navigate('/senac')}
          aria-label="Voltar para CafeSenac"
          className="absolute top-4 left-4 flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
        </button>

        {/* cesta no canto superior direito -> carrinho */}
        <button
          onClick={() => navigate('/carrinho')}
          aria-label="Abrir carrinho"
          className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6h15l-1.5 9h-11z" />
            <circle cx="9" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
        </button>

        {/* título / logo */}
        <div className="flex flex-col items-center mb-4 pt-8">
          <img src={cafeImg} alt="Logo Café" className="w-36 h-auto mb-2 object-contain" />
          <div className="self-start ml-2">
            <span className="bg-[#eef6fb] text-[#3b2a24] px-3 py-1 rounded-full text-sm font-medium">Bebidas</span>
          </div>
        </div>

        {/* grade de produtos */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-6 justify-items-center">
          {products.map((p) => (
            <div key={p.id} className="flex flex-col items-center">
              <button
                onClick={() => navigate(`/senac/bebidas/${p.id}`, { state: p })}
                className="bg-transparent rounded-md p-0"
                aria-label={p.label}
              >
                <img src={p.img} alt={p.label} className="w-20 h-20 object-contain mb-2" />
              </button>

              <div className="bg-[#eef6fb] text-[#3b2a24] text-xs rounded-md px-3 py-1 mt-1">
                {p.label}
              </div>

              <div className="text-sm text-[#3b2a24] mt-1">{p.price}</div>

              <button
                onClick={() => addToCart(p)}
                className="mt-2 bg-[#eef6fb] text-black text-xs rounded-md px-4 py-2 hover:opacity-90 transition"
                aria-label={`Adicionar ${p.label} ao carrinho`}
              >
                Adicionar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SenacBebidas;