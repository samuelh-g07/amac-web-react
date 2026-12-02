import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './css/variables.css';
import './css/base.css';
import './css/layout.css';
import './css/componentes.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);