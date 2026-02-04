import React from 'react';
import '../../styles/layout/Sidebar.css';

export default function Sidebar() {
  const expiringItems = [1, 2, 3]; // Mock
  const events = [1, 2]; // Mock

  return (
    <div className="summary-sidebar">
      <div className="sidebar-header">
        <div className="header-title-group">
          <span className="material-icons-outlined icon-gray">analytics</span>
          <h2>Resumen</h2>
        </div>
        <span className="material-icons-outlined icon-gray" style={{ cursor: 'pointer' }}>chevron_right</span>
      </div>

      <div className="sidebar-tabs">
        <button className="tab-btn active">General</button>
        <button className="tab-btn inactive">Mis actualizaciones</button>
        <button className="filter-btn">
          <span className="material-icons-outlined" style={{ fontSize: '14px' }}>filter_alt</span> Filtros
        </button>
      </div>

      <div className="sidebar-content">
        {/* Charts Section */}
        <div className="section-title">
          <h3>
            <span className="material-icons-outlined" style={{ fontSize: '14px' }}>history</span> 
            Próximos a vencer
          </h3>
          <a href="#" className="link-blue">Ver todos</a>
        </div>

        <div className="charts-grid">
          {/* Chart 1 */}
          <div className="chart-item">
            <p className="chart-label">Incidencias <span className="chart-value">60</span></p>
            <p className="chart-sublabel">Total Abiertas</p>
            <div className="donut-container">
              <svg className="donut-svg">
                <circle className="donut-bg" cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent"></circle>
                <circle className="donut-segment" cx="32" cy="32" r="28" stroke="#FF5252" strokeWidth="6" fill="transparent" strokeDasharray="176" strokeDashoffset="140"></circle>
              </svg>
              <span className="donut-text">10</span>
            </div>
          </div>

          {/* Chart 2 */}
          <div className="chart-item">
            <p className="chart-label">RFI <span className="chart-value">50</span></p>
            <p className="chart-sublabel">Total Abiertas</p>
            <div className="donut-container">
              <svg className="donut-svg">
                <circle className="donut-bg" cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent"></circle>
                <circle className="donut-segment" cx="32" cy="32" r="28" stroke="#FF5252" strokeWidth="6" fill="transparent" strokeDasharray="176" strokeDashoffset="120"></circle>
              </svg>
              <span className="donut-text">23</span>
            </div>
          </div>

          {/* Chart 3 */}
          <div className="chart-item">
            <p className="chart-label">Tareas <span className="chart-value">120</span></p>
            <p className="chart-sublabel">Total Abiertas</p>
            <div className="donut-container">
              <svg className="donut-svg">
                <circle className="donut-bg" cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent"></circle>
                <circle className="donut-segment" cx="32" cy="32" r="28" stroke="#FF5252" strokeWidth="6" fill="transparent" strokeDasharray="176" strokeDashoffset="80"></circle>
              </svg>
              <span className="donut-text">50</span>
            </div>
          </div>
        </div>

        {/* Expiring List */}
        <div style={{ paddingTop: '1rem' }}>
          <div className="list-header">
            <span>Proyecto</span>
            <span>Item</span>
            <span>Fecha Límite</span>
          </div>
          {expiringItems.map((_, i) => (
            <div className="list-item" key={i}>
              <div className="list-item-col-1">
                <p className="list-item-title">Proyecto uno</p>
                <p className="list-item-subtitle">Revisar reportes del mié...</p>
              </div>
              <div className="list-item-col-2">
                <span className="badge-tag">Incidencia</span>
              </div>
              <div className="list-item-col-3">
                <p className="date-text">12/08/2024</p>
                <p className="time-text">15:00</p>
              </div>
            </div>
          ))}
        </div>

        {/* Events List */}
        <div style={{ paddingTop: '1.5rem' }}>
          <div className="section-title">
            <h3>
              <span className="material-icons-outlined" style={{ fontSize: '14px' }}>calendar_today</span> 
              Próximos eventos
            </h3>
            <a href="#" className="link-blue">Ver todos</a>
          </div>

          <div className="list-header">
            <span>Proyecto</span>
            <span style={{ marginRight: '1rem' }}>Equipo</span>
            <span>Fecha Límite</span>
          </div>
          
          {events.map((_, i) => (
            <div className="list-item" key={i} style={{ alignItems: 'center' }}>
               <div className="list-item-col-1">
                  <p className="list-item-title">Proyecto uno</p>
                  <p className="list-item-subtitle">Revisar reportes del mié...</p>
               </div>
               <div className="avatar-pair" style={{ justifyContent: 'center', width: '33%' }}>
                  <div className="avatar-tiny" style={{ backgroundColor: '#E5E7EB' }}></div>
                  <div className="avatar-tiny-initials">JC</div>
               </div>
               <div className="list-item-col-3">
                  <p className="date-text">12/08/2024</p>
                  <p className="time-text">15:00</p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
