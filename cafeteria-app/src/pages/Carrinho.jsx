import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const parsePrice = (priceStr) => {
  if (!priceStr) return 0;
  // "R$ 8,50" -> 8.5
  const n = priceStr.replace(/\s/g, '').replace('R$', '').replace(/\./g, '').replace(',', '.');
  return parseFloat(n) || 0;
};

const formatPrice = (value) => {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const Carrinho = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem('cart') || '[]';
    try {
      setCart(JSON.parse(raw));
    } catch {
      setCart([]);
    }
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const removeItem = (id) => {
    if (!window.confirm('Remover este item do carrinho?')) return;
    const next = cart.filter((c) => c.id !== id);
    saveCart(next);
  };

  const changeQty = (id, delta) => {
    const next = cart.map((c) => {
      if (c.id !== id) return c;
      const qty = Math.max(1, (c.qty || 1) + delta);
      return { ...c, qty };
    });
    saveCart(next);
  };

  const getTotal = () => {
    return cart.reduce((acc, c) => acc + parsePrice(c.price) * (c.qty || 1), 0);
  };

  const confirmPurchase = () => {
    if (cart.length === 0) {
      alert('Seu carrinho está vazio.');
      return;
    }
    if (!window.confirm(`Confirmar compra de ${cart.length} item(ns)? Total ${formatPrice(getTotal())}`)) return;
    // aqui você pode integrar pagamento / backend
    localStorage.removeItem('cart');
    setCart([]);
    alert('Compra confirmada! Obrigado.');
    navigate('/'); // redireciona para home (opcional)
  };

  return (
    <div className="min-h-screen bg-white p-6 flex justify-center">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-gray-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b4f3b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
            <span className="text-sm text-[#3b2a24]">Voltar</span>
          </button>

          <div className="text-center">
            <h1 className="text-lg font-semibold text-[#3b2a24]">Carrinho</h1>
          </div>

          <div className="w-10" /> {/* espaço para balancear layout */}
        </div>

        {cart.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            Seu carrinho está vazio.
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-4 bg-white rounded-lg shadow p-3">
                <div className="w-20 h-20 flex items-center justify-center bg-gray-50 rounded">
                  {item.img ? (
                    <img src={item.img} alt={item.label} className="max-w-full max-h-full object-contain" />
                  ) : (
                    <div className="text-xs text-gray-400">sem imagem</div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="font-medium text-[#3b2a24]">{item.label}</div>
                  <div className="text-sm text-[#3b2a24]">{item.price}</div>

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => changeQty(item.id, -1)}
                      className="w-8 h-8 flex items-center justify-center rounded border text-sm"
                      aria-label="Diminuir quantidade"
                    >
                      -
                    </button>
                    <div className="px-2">{item.qty || 1}</div>
                    <button
                      onClick={() => changeQty(item.id, +1)}
                      className="w-8 h-8 flex items-center justify-center rounded border text-sm"
                      aria-label="Aumentar quantidade"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Remover item"
                    className="p-2 rounded hover:bg-gray-100"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b4f3b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                      <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            <div className="bg-white rounded-lg shadow p-4 flex items-center justify-between">
              <div className="text-sm text-[#3b2a24]">Total</div>
              <div className="text-lg font-semibold text-[#3b2a24]">{formatPrice(getTotal())}</div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { localStorage.removeItem('cart'); setCart([]); }}
                className="flex-1 py-2 bg-gray-200 text-[#3b2a24] rounded-md"
              >
                Limpar carrinho
              </button>

              <button
                onClick={confirmPurchase}
                className="flex-1 py-2 bg-[#eef6fb] text-black rounded-md"
              >
                Confirmar compra
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Carrinho;