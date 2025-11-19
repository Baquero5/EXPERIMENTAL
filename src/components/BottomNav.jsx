// src/components/BottomNav.jsx
import React from 'react';
import { NavLink } from 'react-router-dom'; // Importa NavLink
import styles from './BottomNav.module.css';

const BottomNav = () => {
  return (
    <nav className={styles.nav}>
      {/* NavLink es como Link, pero añade una clase 'active' 
        cuando la URL coincide, perfecto para estilizar la pestaña activa.
      */}
      <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        end // 'end' asegura que solo esté activo en la ruta exacta '/'
      >
        Home
      </NavLink>
      
      <NavLink 
        to="/history"
        className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
      >
        History
      </NavLink>
      
      <NavLink 
        to="/attendance" // Aún no hemos creado esta ruta, pero el link funcionará
        className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
      >
        Attendance
      </NavLink>
    </nav>
  );
};

export default BottomNav;