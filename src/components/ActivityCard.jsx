// src/components/ActivityCard.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Importa Link
import styles from './ActivityCard.module.css';

const ActivityCard = ({ title, description }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imagePlaceholder}>
        [Imagen de Actividad]
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        
        {/* Enlaza el botón a la ruta de actividad (ej. /activity/1) */}
        <Link to="/activity/1" className={styles.button}>
          Lihat
        </Link>
      </div>
    </div>
  );
};

export default ActivityCard;