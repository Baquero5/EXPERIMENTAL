// src/components/Header.jsx
import React from 'react';
import styles from './Header.module.css'; // Importa el CSS Module

const Header = ({ title }) => {
  return (
    <header className={styles.header}> {/* Aplica la clase del módulo */}
      <h2 className={styles.title}>{title}</h2>
      <span className={styles.userIcon}>Usuario</span>
    </header>
  );
};

export default Header;