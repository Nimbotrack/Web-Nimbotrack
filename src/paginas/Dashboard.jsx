import React, { useState, useEffect } from 'react';
import { fetchNimbotrackData } from '../api/dataSimulator';
import ChartContainer from '../componentes/ChartContainer.jsx';
import Header from '../componentes/Header.jsx'; // Asegúrate de crear este componente
import Footer from '../componentes/Footer.jsx'; // Asegúrate de crear este componente
import DataCard from '../componentes/DataCard.jsx'; // Asegúrate de crear este componente

import './Dashboard.css'; // Para estilos específicos del dashboard

const Dashboard = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNimbotrackData().then(fetchedData => {
            setData(fetchedData);
            setLoading(false);
        });
    }, []);

    const latestData = data.length > 0 ? data[data.length - 1] : null;

    if (loading) return <div className="loading-state">Cargando datos de Nimbotrack...</div>;

    return (
        <div className="dashboard-page">
            <Header /> {/* Componente de cabecera */}
            <main className="dashboard-content">
                <h1 className="dashboard-title">Panel de Control de Nimbotrack 📊</h1>
                
                {latestData && (
                    <div className="current-data-cards">
                        <DataCard label="Temperatura Actual" value={`${latestData.temperature.toFixed(1)} °C`} />
                        <DataCard label="Humedad Actual" value={`${latestData.humidity.toFixed(1)} %`} />
                        <DataCard label="Presión Actual" value={`${latestData.pressure.toFixed(1)} hPa`} />
                        <DataCard label="Última Lluvia" value={latestData.rain ? 'Sí' : 'No'} />
                    </div>
                )}

                <div className="charts-grid">
                    <ChartContainer
                        title="Temperatura"
                        data={data}
                        dataKey="temperature"
                        color="#ef4444" // Rojo
                        unit="°C"
                    />
                    <ChartContainer
                        title="Humedad"
                        data={data}
                        dataKey="humidity"
                        color="#3b82f6" // Azul
                        unit="%"
                    />
                    <ChartContainer
                        title="Presión Atmosférica"
                        data={data}
                        dataKey="pressure"
                        color="#22c55e" // Verde
                        unit="hPa"
                    />
                    {/* Para la lluvia, podrías usar un gráfico de barras o un "histograma" */}
                    {/* O simplemente mostrar los eventos de lluvia en un formato diferente */}
                    {/* Por ahora, omitimos un gráfico de líneas para la lluvia ya que es binario */}
                </div>
            </main>
            <Footer /> {/* Componente de pie de página */}
        </div>
    );
};

export default Dashboard;