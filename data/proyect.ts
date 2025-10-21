// @/data/proyect.ts

export interface Proyect {
    id: number;
    Titulo: string;
    Proyect: string;
    tech?: string[];
    featured?: boolean;
    category?: string;
    link?: string;
}

export const ProyectData: Proyect[] = [
    {
        id: 1,
        Titulo: "E-Commerce Mobile App",
        Proyect: "Aplicación móvil de comercio electrónico con carrito de compras, pasarela de pagos y sistema de notificaciones push en tiempo real.",
        tech: ["React Native", "TypeScript", "Firebase", "Stripe"],
        featured: true,
        category: "Comercio Electrónico"
    },
    {
        id: 2,
        Titulo: "Task Manager Pro",
        Proyect: "Gestor de tareas y proyectos con colaboración en tiempo real, calendario integrado y sistema de recordatorios.",
        tech: ["Expo", "Redux Toolkit", "AsyncStorage", "React Navigation"],
        featured: false,
        category: "Productividad"
    },
    {
        id: 3,
        Titulo: "Weather Forecast App",
        Proyect: "Aplicación del clima con pronóstico extendido, alertas meteorológicas y mapas interactivos con geolocalización.",
        tech: ["React Native", "OpenWeather API", "MapBox"],
        featured: false,
        category: "Utilidades"
    },
    {
        id: 4,
        Titulo: "Social Media Dashboard",
        Proyect: "Dashboard para gestión de redes sociales con análisis de métricas, programación de publicaciones y generación de reportes.",
        tech: ["React Native", "Chart.js", "Firebase", "TypeScript"],
        featured: true,
        category: "Marketing"
    },
    {
        id: 5,
        Titulo: "Fitness Tracker",
        Proyect: "Aplicación de seguimiento de ejercicios con planes de entrenamiento personalizados, contador de calorías y estadísticas.",
        tech: ["Expo", "React Native", "SQLite", "HealthKit"],
        featured: false,
        category: "Salud y Fitness"
    },
    {
        id: 6,
        Titulo: "Recipe Book App",
        Proyect: "Libro de recetas digital con búsqueda inteligente, modo paso a paso para cocinar y lista de compras automática.",
        tech: ["React Native", "TypeScript", "Firebase Firestore"],
        featured: false,
        category: "Gastronomía"
    }
];