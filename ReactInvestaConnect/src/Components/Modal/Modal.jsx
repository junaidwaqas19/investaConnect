import React from 'react';
import styles from './modal.styles.module.css';

const Modal = ({ isOpen, onClose, errors }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <button className={styles.closeButton} onClick={onClose}>×</button>
        <br/>
        <h2 className={styles.modalHeading}>Validation Errors</h2>
        <div>
          <ul>
            {errors.map((error, index) => (
              <li key={index} style={{color:'white',padding:'0.2rem',fontSize:'16px',}}>{error}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Modal;
