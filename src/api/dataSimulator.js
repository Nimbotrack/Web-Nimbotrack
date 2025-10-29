// src/api/dataSimulator.js
const generateHistoricalData = (days = 30) => {
    const data = [];
    const now = new Date();
    
    // Calcula la cantidad total de puntos (6 puntos por hora * 24 horas * días)
    const totalPoints = 6 * 24 * days; 

    for (let i = 0; i < totalPoints; i++) {
        // Cada punto de datos representa 10 minutos en el pasado
        const timestamp = new Date(now.getTime() - i * 10 * 60000); 

        data.push({
            time: timestamp.toISOString(),
            temperature: (Math.random() * 10) + 15, // 15°C a 25°C
            humidity: (Math.random() * 30) + 60,    // 60% a 90%
            pressure: (Math.random() * 10) + 1000,  // 1000 hPa a 1010 hPa
            rain: Math.random() > 0.95 ? 1 : 0      // 5% de probabilidad de lluvia
        });
    }
    return data.reverse(); // Ordenar del más antiguo al más reciente
};

export const fetchNimbotrackData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(generateHistoricalData());
        }, 500); // Simula un pequeño retraso de red
    });
};