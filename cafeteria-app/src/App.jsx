// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import HomeSelection from './pages/HomeSelection';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CafeSenac from './pages/CafeSenac';
import CafeSesc from './pages/CafeSesc';
import SenacBebidas from "./pages/SenacBebidas";
import SescBebidas from "./pages/SescBebidas";
import SenacBolos from "./pages/SenacBolos";
import SescBolos from './pages/SescBolos';
import SenacSalgados from './pages/SenacSalgados';
import SescSalgados from './pages/SescSalgados';
import Carrinho from './pages/Carrinho';
import Admin from './pages/Admin';
import Estoque from './pages/Estoque';
import AdicionarProduto from './pages/AdicionarProduto';
import AdicionarEscola from './pages/AdicionarEscola';
import Relatorios from './pages/Relatorios';




function App() {
  return (
    <Router>
      <Routes path='/'>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/home" element={<HomeSelection />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/senac" element={<CafeSenac />} />
        <Route path="/sesc" element={<CafeSesc />} />
        <Route path="/senac/bebidas" element={<SenacBebidas />} />
        <Route path="/sesc/bebidas" element={<SescBebidas />} />
        <Route path="/senac/bolos" element={<SenacBolos />} />
        <Route path="/sesc/bolos" element={<SescBolos />} />
        <Route path="/senac/salgados" element={<SenacSalgados />} />
        <Route path="/sesc/salgados" element={<SescSalgados />} />
        <Route path="/carrinho" element={<Carrinho />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/estoque" element={<Estoque />} />
        <Route path="/produto" element={<AdicionarProduto />} />
        <Route path="/escola" element={<AdicionarEscola />} />
        <Route path="/relatorios" element={<Relatorios />} />
      </Routes>
    </Router>
  );
}
export default App;
