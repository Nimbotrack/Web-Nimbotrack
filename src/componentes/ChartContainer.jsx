import React, { useState, useMemo } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';
import './ChartContainer.css'; // Para los estilos del botón

const ChartContainer = ({ title, data, dataKey, color, unit }) => {
    const [period, setPeriod] = useState('diario'); // 'diario', 'semanal', 'mensual'

    // Lógica para procesar los datos según el período seleccionado
    const processedData = useMemo(() => {
        if (!data || data.length === 0) return [];

        const now = new Date();
        let filtered = [];

        if (period === 'diario') {
            // Últimas 24 horas (144 puntos de 10 minutos)
            const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
            filtered = data.filter(d => new Date(d.time) >= twentyFourHoursAgo);
            // Formatear la hora para el eje X
            return filtered.map(d => ({
                ...d,
                formattedTime: new Date(d.time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
            }));
        } else if (period === 'semanal') {
            // Agrupar por hora para la última semana
            const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            const hourlyData = {};

            data.forEach(d => {
                const itemTime = new Date(d.time);
                if (itemTime >= oneWeekAgo) {
                    // Crea una clave única por hora (ej. 'YYYY-MM-DD HH')
                    const hourKey = itemTime.toISOString().slice(0, 13); // 'YYYY-MM-DDTHH'
                    if (!hourlyData[hourKey]) {
                        hourlyData[hourKey] = { sum: 0, count: 0, time: itemTime };
                    }
                    hourlyData[hourKey].sum += d[dataKey];
                    hourlyData[hourKey].count++;
                }
            });

            // Convierte el objeto a un array y calcula promedios
            return Object.values(hourlyData)
                .map(h => ({
                    time: h.time.toISOString(),
                    formattedTime: h.time.toLocaleDateString('es-ES', { month: 'short', day: 'numeric', hour: '2-digit' }),
                    [dataKey]: h.sum / h.count
                }))
                .sort((a, b) => new Date(a.time) - new Date(b.time)); // Asegurarse de que esté ordenado
        } else if (period === 'mensual') {
            // Agrupar por día para el último mes
            const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000); // Aproximado
            const dailyData = {};

            data.forEach(d => {
                const itemTime = new Date(d.time);
                if (itemTime >= oneMonthAgo) {
                    // Crea una clave única por día (ej. 'YYYY-MM-DD')
                    const dayKey = itemTime.toISOString().slice(0, 10);
                    if (!dailyData[dayKey]) {
                        dailyData[dayKey] = { sum: 0, count: 0, time: itemTime };
                    }
                    dailyData[dayKey].sum += d[dataKey];
                    dailyData[dayKey].count++;
                }
            });

            // Convierte el objeto a un array y calcula promedios
            return Object.values(dailyData)
                .map(d => ({
                    time: d.time.toISOString(),
                    formattedTime: d.time.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' }),
                    [dataKey]: d.sum / d.count
                }))
                .sort((a, b) => new Date(a.time) - new Date(b.time));
        }

        return []; // En caso de que no haya un período válido
    }, [data, period, dataKey]);

    const formatXAxis = (tickItem) => {
        // En Recharts, el tickItem es el valor de la clave que se mapea al eje X
        // Aquí usamos 'formattedTime' para asegurar que siempre haya un formato legible
        return tickItem;
    };


    return (
        <section className="chart-panel">
            <h3>{title}</h3>
            <div className="period-selector">
                <button onClick={() => setPeriod('diario')} className={period === 'diario' ? 'active' : ''}>Diario</button>
                <button onClick={() => setPeriod('semanal')} className={period === 'semanal' ? 'active' : ''}>Semanal</button>
                <button onClick={() => setPeriod('mensual')} className={period === 'mensual' ? 'active' : ''}>Mensual</button>
            </div>

            {processedData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                    <LineChart
                        data={processedData}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                            dataKey="formattedTime" // Usamos la clave formateada para el eje X
                            tickFormatter={formatXAxis}
                            interval="preserveStartEnd" // Muestra suficientes ticks para evitar amontonamiento
                            angle={-45} // Inclina las etiquetas para mejor legibilidad
                            textAnchor="end"
                            height={60} // Da más espacio al eje X
                        />
                        <YAxis label={{ value: unit, angle: -90, position: 'insideLeft' }} />
                        <Tooltip
                             formatter={(value) => `${value.toFixed(2)} ${unit}`}
                             labelFormatter={(label) => `Fecha/Hora: ${label}`}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey={dataKey}
                            stroke={color}
                            activeDot={{ r: 8 }}
                            name={title}
                        />
                    </LineChart>
                </ResponsiveContainer>
            ) : (
                <p>No hay datos disponibles para mostrar en este período.</p>
            )}
        </section>
    );
};

export default ChartContainer;