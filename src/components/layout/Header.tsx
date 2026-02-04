import React from 'react';
import '../../styles/layout/Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="logo-section">
        <div className="logo-icon">
          <span className="material-icons-outlined">hive</span>
        </div>
        <span className="brand-name">Spybee</span>
      </div>
      <div className="user-section">
        <div className="user-info">
          <div className="user-details">
            <p className="user-name">Marco</p>
            <p className="user-role">Administrador</p>
          </div>
          <div className="avatar">
            M
          </div>
          <span className="material-icons-outlined expand-icon">expand_more</span>
        </div>
      </div>
    </header>
  );
}
