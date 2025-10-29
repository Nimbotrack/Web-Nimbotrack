// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './paginas/Dashboard.jsx'; 
import About from './paginas/About'; 
// Importa otros componentes si es necesario

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        {/* Aquí podrías añadir una ruta para un componente 404 si deseas */}
      </Routes>
    </Router>
  );
};

export default App;