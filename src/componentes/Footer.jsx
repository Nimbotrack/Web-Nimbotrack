// src/componentes/Footer.js
import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-nimbotrack">
            <div className="footer-content">
                <div className="footer-section project-info">
                    <h4>Nimbotrack</h4>
                    <p>Monitoreo Climático Inteligente para la optimización de cultivos y la predicción de lluvias.</p>
                </div>
                
                <div className="footer-section links">
                    <h4>Enlaces Rápidos</h4>
                    <ul>
                        <li><a href="/about">Acerca de</a></li>
                        <li><a href="/dashboard">Ver Datos</a></li>
                        <li><a href="/contact">Soporte</a></li>
                    </ul>
                </div>

                <div className="footer-section contact">
                    <h4>Contacto</h4>
                    <p>Email: info@nimbotrack.com</p>
                    <p>Desarrollado por [Tu Equipo/Nombre]</p>
                </div>
            </div>
            <div className="footer-bottom">
                &copy; {new Date().getFullYear()} Nimbotrack. Todos los derechos reservados.
            </div>
        </footer>
    );
};

export default Footer;