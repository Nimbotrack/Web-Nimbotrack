// src/componentes/DataCard.js
import React from 'react';
import './DataCard.css'; // Estilos para la tarjeta

const DataCard = ({ label, value }) => {
    return (
        <div className="data-card">
            <p className="data-card-label">{label}</p>
            <h2 className="data-card-value">{value}</h2>
        </div>
    );
};

export default DataCard;