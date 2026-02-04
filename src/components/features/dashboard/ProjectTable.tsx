import React from 'react';
import '../../../styles/features/dashboard/ProjectTable.css';

export default function ProjectTable() {
  const projects = [1, 2, 3, 4]; // Mock data to replicate loop

  return (
    <div className="project-table-container">
      <div style={{ overflowX: 'auto' }}>
        <table className="project-table">
          <thead>
            <tr>
              <th>Proyecto</th>
              <th>Plan</th>
              <th>Estado</th>
              <th className="text-center" style={{ textAlign: 'center' }}>Equipo</th>
              <th>Items por vencer</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((_, index) => (
              <tr key={index}>
                <td>
                  <div className="project-info">
                    <div className="project-icon">
                      <span className="material-icons-outlined" style={{ fontSize: '1.25rem' }}>corporate_fare</span>
                    </div>
                    <div>
                      <p className="project-name">Nombre del Proyecto</p>
                      <p className="project-date">24 Nov 2023 - 24 Nov 2023</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="badge-plan">Pequeño</span>
                </td>
                <td>
                  <span className="status-active">
                    <span className="status-dot"></span> Activo
                  </span>
                </td>
                <td>
                  <div className="avatar-group">
                    <div className="avatar-sm bg-yellow-100">JC</div>
                    <div className="avatar-sm bg-yellow-200">JC</div>
                    <div className="avatar-sm bg-primary">3+</div>
                  </div>
                </td>
                <td>
                  <div className="stats-container">
                    <div className="stat-item">
                      <p>45</p>
                      <p>Incidencias</p>
                    </div>
                    <div className="stat-item">
                      <p>45</p>
                      <p>RFI</p>
                    </div>
                    <div className="stat-item">
                      <p>45</p>
                      <p>Tareas</p>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
