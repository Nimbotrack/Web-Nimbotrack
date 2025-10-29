// src/componentes/Header.js
import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header-nimbotrack">
            <div className="header-content">
                <div className="logo">
                    {/* Reemplaza con el logo de Nimbotrack */}
                    <a href="/" className="logo-link">
                        <span role="img" aria-label="Nimbotrack Logo">⛈️</span> Nimbotrack
                    </a>
                </div>
                <nav className="nav-links">
                    <ul>
                        <li><a href="/" className="nav-item active">Dashboard</a></li>
                        <li><a href="/about" className="nav-item">Acerca del Proyecto</a></li>
                        <li><a href="/contact" className="nav-item">Contacto</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;