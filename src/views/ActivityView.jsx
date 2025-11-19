// src/views/ActivityView.jsx
import React from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';

const ActivityView = () => {
  return (
    <div className="screen-container">
      <Header title="Activity View" />
      <main style={{ padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
        <h2>Detail Aktivitas</h2>
        <p>Konten detail aktivitas ada di sini...</p>
        <button style={{ /* Estilos rápidos */
          backgroundColor: '#3A62FF', color: 'white', padding: '1rem', 
          border: 'none', borderRadius: '8px', fontSize: '1rem', width: '100%',
          marginTop: '2rem'
        }}>
          Registrasi
        </button>
      </main>
      <BottomNav />
    </div>
  );
};

export default ActivityView;