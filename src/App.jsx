// src/App.jsx
import React from 'react';
import MainDisplay from './views/MainDisplay'; // Importa la nueva vista
import './index.css'; // Asegúrate de que los estilos globales estén importados

function App() {
  return (
    <MainDisplay /> // Renderiza la vista MainDisplay
  );
}

export default App;