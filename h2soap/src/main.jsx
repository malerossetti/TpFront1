

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom'; // Importa el componente Router
import './styles/styles.css'; // <<-- IMPORTACIÓN DEL CSS GLOBAL DE H2SOAP


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Envolver la aplicación para que React Router funcione */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
