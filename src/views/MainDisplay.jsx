// src/views/MainDisplay.jsx
import React from 'react';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import ActivityCard from '../components/ActivityCard';
import styles from './MainDisplay.module.css'; // Importa el módulo

const MainDisplay = () => {
  return (
    // 'screen-container' es la clase global de index.css
    <div className="screen-container"> 
      
      <Header title="Main Display" />

      <main className={styles.mainContent}> {/* Aplica clase de módulo */}
        <p className={styles.welcomeMessage}>Selamat Datang, Nama</p>
        
        <ActivityCard 
          title="Aktivitas 1" 
          description="Deskripsi singkat aktivitas 1..." 
        />
        
        <ActivityCard 
          title="Aktivitas 2" 
          description="Deskripsi singkat aktivitas 2..." 
        />
      </main>

      <BottomNav />

    </div>
  );
};

export default MainDisplay;