# Weather App

App de práctica en React que muestra el clima actual de varias ciudades usando la API de [OpenWeatherMap](https://openweathermap.org/api).

Hecha originalmente con Create React App; migrada a [Vite](https://vite.dev/) el 10/12/2026 porque CRA está abandonado y arrastraba cientos de dependencias vulnerables.

## Requisitos

- Node.js 20.19 o superior (probado con Node 24).
- Una clave gratuita de OpenWeatherMap.

## Configurar la clave de la API

La clave **no** va en el código. Se lee de la variable de entorno `VITE_OPENWEATHER_API_KEY`:

1. Copiar `.env.example` como `.env.local` (este archivo está ignorado por git).
2. Poner la clave: `VITE_OPENWEATHER_API_KEY=tu_clave`.

> Ojo: las variables `VITE_...` quedan incluidas en el JavaScript que se genera con `npm run build`, así que cualquiera que abra la página publicada puede verla. Usar una clave gratuita y sin datos de pago.

## Comandos

Desde la carpeta `weather-app/`:

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias (el único lockfile es `package-lock.json`). |
| `npm run dev` (o `npm start`) | Levanta el servidor de desarrollo en http://localhost:3000. |
| `npm test` | Corre las pruebas con Vitest. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente lo que quedó en `dist/`. |
