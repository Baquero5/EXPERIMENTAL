// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './index.css'; // Estilos globales

// Importa todas nuestras vistas
import MainDisplay from './views/MainDisplay';
import ActivityView from './views/ActivityView';
import ActivityHistory from './views/ActivityHistory';
// Nota: Aún no hemos creado Login, usaremos MainDisplay como la raíz por ahora.

// Define las rutas de la aplicación
const router = createBrowserRouter([
  {
    path: '/', // La ruta raíz
    element: <MainDisplay />,
  },
  {
    path: '/history', // Ruta para el historial
    element: <ActivityHistory />,
  },
  {
    path: '/activity/:activityId', // Ruta dinámica para una actividad
    element: <ActivityView />,
    // :activityId significa que puede ser /activity/1, /activity/2, etc.
  },
  // Añadiríamos más rutas aquí (ej. /attendance, /login)
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* En lugar de renderizar <App />, renderizamos el RouterProvider */}
    <RouterProvider router={router} />
  </React.StrictMode>
);