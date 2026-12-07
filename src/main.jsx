import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CadastroFuncionarios from './CadastroFuncionarios.jsx';
import './funcionarios.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CadastroFuncionarios />
  </StrictMode>
);
