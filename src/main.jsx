// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client'; // Importa el cliente de React DOM para la versión 18
import './styles.css'; // Asegúrate de importar tus estilos globales
import App from './App.jsx'; // Importa tu componente principal

// Usa el nuevo método de renderizado de React 18
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);