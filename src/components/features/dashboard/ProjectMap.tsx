import React from 'react';
import '../../../styles/features/dashboard/ProjectMap.css';

export default function ProjectMap() {
  return (
    <div className="project-map-container">
      <img 
        alt="Satellite view map of projects" 
        className="map-image" 
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkvFkc6_DJFCeuoRl6uMaDL_W1Qcun_9VxK_YSD5-x1WBShR5o5bPazl4viszcj3mee6YITzgT4JJl5gYG_I_WQE0YZ4hftTDsKZbcF-zJnBesxBWtMYWXbQF8jCxKiVDyiT8LEjI4HVe0VNCj4ostYyP2lZrc7h8xhM2xzvgqH6WzWI6mDwxPQlPi3THq5MyCox9Q6jez-FZuePOz7usRLymn0T6BnwCLlcFEK6D-gOcTEQGfO0phx16XncnmBTb6D7e9zXeZwxdB"
      />
      
      <div className="map-controls">
        <button className="map-btn">
          <span className="material-icons-outlined">navigation</span>
        </button>
        <button className="map-btn">
          <span className="material-icons-outlined">my_location</span>
        </button>
      </div>

      <div className="map-layer-btn">
        <button className="map-btn">
          <span className="material-icons-outlined">layers</span>
        </button>
      </div>

      {/* Pin 1 */}
      <div className="map-pin" style={{ top: '25%', left: '50%' }}>
        <div className="pin-label">Bodega FEMSA</div>
        <div className="pin-dot"></div>
      </div>

      {/* Pin 2 */}
      <div className="map-pin" style={{ top: '33.333%', left: '66.666%' }}>
        <div className="pin-dot"></div>
      </div>
    </div>
  );
}
