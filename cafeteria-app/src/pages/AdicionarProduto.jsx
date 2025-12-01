import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClient } from '@supabase/supabase-js';
import BackButton from '../components/BackButton';

const STORAGE_KEY = 'stockData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase: verifique VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no .env');
}
// evita múltiplas instâncias em dev/HMR
const _g = globalThis;
if (!_g.__supabase_client) {
  _g.__supabase_client = createClient(supabaseUrl, supabaseAnonKey);
}
const supabase = _g.__supabase_client;

const AdicionarProduto = () => {
  const navigate = useNavigate();
  const [produto, setProduto] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [valor, setValor] = useState('');
  const [img, setImg] = useState('');
  const [uploading, setUploading] = useState(false);

  // state para escola selecionada e lista carregada do localStorage (chave 'schools')
  const [escola, setEscola] = useState('');
  const [escolas, setEscolas] = useState([]);

  useEffect(() => {
    const loadSchools = () => {
      try {
        const raw = localStorage.getItem('schools');
        const arr = raw ? JSON.parse(raw) : [];
        // normaliza para { id, nome }
        const normalized = arr.map(s => ({ id: s.id, nome: s.nome }));
        setEscolas(normalized);
      } catch (e) {
        console.error('Erro ao carregar escolas do localStorage', e);
        setEscolas([]);
      }
    };
    loadSchools();
  }, []);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      // nome único sem prefixar com o nome do bucket (evita images/images/...)
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}_${Math.random().toString(36).slice(2)}.${fileExt}`;
      const filePath = `${fileName}`; // sem pasta

      // tenta enviar ao Supabase (se configurado)
      let uploadError = null;
      if (supabase && supabase.storage) {
        const res = await supabase.storage.from('images').upload(filePath, file, { cacheControl: '3600', upsert: false }).catch(err => ({ error: err }));
        uploadError = res?.error ?? null;
      }

      if (!uploadError) {
        // se upload aparentemente ok, tenta obter publicUrl
        const { data: publicData } = supabase?.storage?.from('images')?.getPublicUrl?.(filePath) ?? {};
        if (publicData?.publicUrl) {
          setImg(publicData.publicUrl);
          return;
        }
        // tenta signedUrl como fallback (caso bucket privado)
        const { data: signedData, error: signedError } = supabase?.storage?.from('images')?.createSignedUrl 
          ? await supabase.storage.from('images').createSignedUrl(filePath, 60 * 60).catch(err => ({ error: err })) 
          : { data: null, error: 'no-signed-fn' };
        if (!signedError && signedData?.signedUrl) {
          setImg(signedData.signedUrl);
          return;
        }
        // se chegou aqui sem publicUrl nem signedUrl, marca erro para fallback local
        uploadError = uploadError || { message: 'Não foi possível obter URL pública do Supabase' };
      }

      // se houve erro no upload ou não foi possível obter url, usa fallback local (data URL)
      console.warn('Supabase upload failed or no public URL — usando fallback local:', uploadError);
      await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => {
          reader.abort();
          reject(new Error('Falha ao ler arquivo'));
        };
        reader.onload = () => {
          const dataUrl = reader.result;
          setImg(dataUrl); // salva data URL no state; será persistido no localStorage ao salvar o produto
          resolve();
        };
        reader.readAsDataURL(file);
      });
      alert('Imagem armazenada localmente (fallback). Se quiser usar Supabase, verifique bucket/config.');
    } catch (err) {
      console.error('Erro no handleFileChange', err);
      alert('Erro ao processar a imagem (ver console).');
    } finally {
      setUploading(false);
    }
  };

  const save = () => {
    if (!produto.trim()) { alert('Nome obrigatório'); return; }
    if (!escola) { alert('Selecione a escola'); return; } // validação da escola

    const id = `${produto.trim().toLowerCase().replace(/\s+/g, '_')}_${Date.now()}`;
    const escolaNome = escolas.find(s => s.id === escola)?.nome || '';

    const item = {
      id,
      produto: produto.trim(),
      quantidade: Number(quantidade) || 0,
      valor: valor || 'R$ 0,00',
      img: img || '',
      escola: { id: escola, nome: escolaNome }, // salva info da escola
    };
    const raw = localStorage.getItem(STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    arr.unshift(item);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    alert('Produto adicionado');
    navigate('/estoque');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
        <div className="flex items-center justify-between mb-3">
          <BackButton />
          <h2 className="text-lg font-semibold">Adicionar Produto</h2>
        </div>
        <input className="w-full mb-2 p-2 border rounded" placeholder="Nome" value={produto} onChange={(e)=>setProduto(e.target.value)} />
        <input className="w-full mb-2 p-2 border rounded" placeholder="Quantidade" type="number" value={quantidade} onChange={(e)=>setQuantidade(e.target.value)} />
        <input className="w-full mb-2 p-2 border rounded" placeholder="Valor (ex: R$ 5,00)" value={valor} onChange={(e)=>setValor(e.target.value)} />

        {/* select para escolher a escola */}
        <select
          className="w-full mb-3 p-2 border rounded"
          value={escola}
          onChange={(e) => setEscola(e.target.value)}
        >
          <option value="">Selecione a escola</option>
          {escolas.length === 0 && <option disabled>Sem escolas cadastradas</option>}
          {escolas.map(s => (
            <option key={s.id} value={s.id}>{s.nome}</option>
          ))}
        </select>

        {/* substitui o input de URL por um input file que faz upload ao Supabase */}
        <input className="w-full mb-3 p-2 border rounded" type="file" accept="image/*" onChange={handleFileChange} />
        {uploading && <div className="mb-2 text-sm text-gray-500">Enviando imagem...</div>}
        {img && <img src={img} alt="preview" className="mb-3 w-full h-40 object-cover rounded" />}
        <div className="flex gap-2">
          <button onClick={save} className="flex-1 py-2 bg-[#3b2a24] text-white rounded">Salvar</button>
          <button onClick={() => navigate(-1)} className="flex-1 py-2 bg-gray-100 rounded">Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default AdicionarProduto;