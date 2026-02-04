'use client';

import React, { useEffect, useState } from 'react';
import Header from '../components/layout/Header';
import ProjectMap from '../components/features/dashboard/ProjectMap';
import ProjectTable from '../components/features/dashboard/ProjectTable';
import Sidebar from '../components/layout/Sidebar';
import '../styles/pages/dashboard.css';

export default function DashboardPage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check system preference or logic
    if (document.documentElement.classList.contains('dark')) {
      setIsDark(true);
    }
  }, []);

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      setIsDark(false);
    } else {
      html.classList.add('dark');
      setIsDark(true);
    }
  };

  return (
    <>
      <Header />
      <main className="page-main">
        <div className="main-content">
          {/* Title and Controls */}
          <div className="title-section">
            <div className="title-group">
              <h1 className="page-title">Mis proyectos</h1>
              <span className="badge-count">13 Proyectos</span>
            </div>
            
            <div className="controls-group">
              <div className="view-options">
                <button className="view-btn"><span className="material-icons-outlined" style={{ fontSize: '1.25rem' }}>tune</span></button>
                <button className="view-btn"><span className="material-icons-outlined" style={{ fontSize: '1.25rem' }}>reorder</span></button>
                <button className="view-btn active"><span className="material-icons-outlined" style={{ fontSize: '1.25rem' }}>grid_view</span></button>
                <button className="view-btn"><span className="material-icons-outlined" style={{ fontSize: '1.25rem' }}>location_on</span></button>
              </div>
              
              <div className="search-input-wrapper">
                <input 
                  className="search-input" 
                  placeholder="Buscar" 
                  type="text" 
                />
                <span className="material-icons-outlined search-icon">search</span>
              </div>
              
              <button className="create-btn">
                <span className="material-icons-outlined">add</span>
                Crear proyecto
              </button>
            </div>
          </div>

          <ProjectMap />
          <ProjectTable />
        </div>

        <aside className="sidebar-section">
          <Sidebar />
        </aside>
      </main>

      <button className="mode-toggle-btn" onClick={toggleDarkMode}>
        <span className="material-icons-outlined">
          {isDark ? 'light_mode' : 'dark_mode'}
        </span>
      </button>
    </>
  );
}
