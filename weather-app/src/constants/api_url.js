// La clave de OpenWeatherMap se lee de la variable de entorno VITE_OPENWEATHER_API_KEY
// (archivo weather-app/.env.local, ignorado por git). Ver README.
export const api_key = import.meta.env.VITE_OPENWEATHER_API_KEY;
export const url_base_weather = "https://api.openweathermap.org/data/2.5/weather";
