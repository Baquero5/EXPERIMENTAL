// src/views/ActivityHistory.jsx
import React from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import styles from './MainDisplay.module.css'; // Reutilizamos estilos

const ActivityHistory = () => {
  return (
    <div className="screen-container">
      <Header title="Activity History" />
      <main className={styles.mainContent}>
        {/* Aquí iría la lista de tarjetas de historial */}
        <p>Riwayat aktivitas Anda akan muncul di sini.</p>
      </main>
      <BottomNav />
    </div>
  );
};

export default ActivityHistory;