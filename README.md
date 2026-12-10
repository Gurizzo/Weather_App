# Weather App

App web hecha en React que muestra el clima actual de varias ciudades (Montevideo, Washington, Bogotá, Ciudad de México, Madrid, Lima y Tokio) con los datos de la API de [OpenWeatherMap](https://openweathermap.org/api). Para cada ciudad muestra un ícono según el estado del tiempo, la temperatura en grados Celsius, la humedad y la velocidad del viento.

## Contexto

Es un **proyecto de práctica para aprender React**, hecho entre diciembre de 2019 y marzo de 2020 siguiendo un curso (en la historia de git hay commits como "Seccion 3" y "Seccion 4"). La app se armó con Create React App y es una sola pantalla: una lista de ciudades a la izquierda y un panel de detalle a la derecha, que quedó sin terminar.

## Demo

Las dos versiones muestran lo mismo: el clima de las 7 ciudades.

**Sin IA**: el código original, con Create React App ([rama `codigo-sin-ia-legacy`](https://github.com/Gurizzo/Weather_App/tree/codigo-sin-ia-legacy), [Release `sin-ia`](https://github.com/Gurizzo/Weather_App/releases/tag/sin-ia)).

![Demo de la versión original, sin IA](docs/demo-sin-ia.gif)

**Con IA**: la versión actual de `master`, migrada a Vite ([Release `v1.0.0`](https://github.com/Gurizzo/Weather_App/releases/tag/v1.0.0)).

![Demo de la versión actual, con IA](docs/demo.gif)

Para probarla, descargar el código fuente (`.zip`) del Release y seguir los pasos de [Cómo correrla](#cómo-correrla): hace falta una clave propia de OpenWeatherMap.

## Temas que trabaja

| Tema | Dónde se ve |
|---|---|
| Componentes de clase con estado (`this.state`, `setState`) | `WeatherLocation` en [`src/components/WeatherLocation/index.jsx`](weather-app/src/components/WeatherLocation/index.jsx) y `App` en [`src/App.jsx`](weather-app/src/App.jsx) |
| Ciclo de vida: pedir datos al montar el componente (`componentDidMount`) | `WeatherLocation` |
| Componentes funcionales y composición | `Location`, `LocationList`, `WeatherData`, `WeatherTemperature` y `WeatherExtraInfo` |
| Props y validación con `prop-types` | Todos los componentes de [`src/components/WeatherLocation/`](weather-app/src/components/WeatherLocation) |
| Listas con `map` y `key` | `LocationList` arma un `WeatherLocation` por ciudad |
| Comunicar eventos de hijo a padre con callbacks | `onWeatherLocationClick` → `onSelectedLocation` → `handleSelectionLocation` en `App` |
| Consumir una API REST con `fetch` y promesas | `WeatherLocation` + [`src/Services/getUrlWeatherByCity.js`](weather-app/src/Services/getUrlWeatherByCity.js) |
| Transformar la respuesta de la API (Kelvin a Celsius, código del tiempo a estado) | [`src/Services/transformWeather.js`](weather-app/src/Services/transformWeather.js), con `convert-units` |
| Constantes compartidas | [`src/constants/`](weather-app/src/constants) |
| Renderizado condicional (cargando / datos) | `WeatherLocation` muestra un `CircularProgress` hasta que llegan los datos |
| Librería de componentes visuales | Material-UI: `AppBar`, `Toolbar`, `Typography`, `Paper`, `CircularProgress` |
| Grilla responsive y media queries | `react-flexbox-grid` en `App` y `@media` en [`styles.css`](weather-app/src/components/WeatherLocation/styles.css) |
| Íconos del clima | Hoja de estilos de Weather Icons y el componente `WeatherTemperature` |

## Stack

- React 16 + Material-UI 4 + react-flexbox-grid.
- Vite para desarrollo y build (al principio era Create React App).
- Vitest + Testing Library para las pruebas.
- API de OpenWeatherMap (clima actual por ciudad).

## Estructura

```
weather-app/
├── index.html               Página de entrada (carga los estilos de Weather Icons y la fuente Roboto)
├── vite.config.js
├── .env.example             Modelo del archivo con la clave de la API
└── src/
    ├── index.jsx            Monta la app
    ├── App.jsx              Barra superior, lista de ciudades y panel de detalle
    ├── App.test.jsx         Prueba de la pantalla principal (con fetch simulado)
    ├── constants/           URL de la API y estados del tiempo
    ├── Services/            Arma la URL de cada ciudad y transforma la respuesta
    └── components/
        ├── IconoClima/      Ícono del clima (reemplaza a react-weathericons)
        └── WeatherLocation/ Ciudad, lista de ciudades y datos del clima
```

## Cómo correrla

Hace falta Node.js 20.19 o superior y una clave gratuita de [OpenWeatherMap](https://openweathermap.org/api).

1. Copiar `weather-app/.env.example` como `weather-app/.env.local` y poner la clave:
   ```
   VITE_OPENWEATHER_API_KEY=tu_clave
   ```
   El archivo `.env.local` está ignorado por git: nunca subir una clave real al repo.
2. Instalar y levantar:
   ```
   cd weather-app
   npm install
   npm run dev
   ```
   La app queda en http://localhost:3000.

Los demás comandos (pruebas, build) están en [`weather-app/README.md`](weather-app/README.md).

## Código original (sin IA)

La rama [`codigo-sin-ia-legacy`](https://github.com/Gurizzo/Weather_App/tree/codigo-sin-ia-legacy) tiene el código **tal como lo escribí yo, sin IA**, con Create React App. Es la versión para mirar si interesa ver cómo programaba React en ese momento.

`master` tiene además cambios hechos **con IA desde el 10/12/2026**, para mantener el proyecto: se migró de Create React App (abandonado) a Vite para cerrar las alertas de seguridad de las dependencias, la clave de la API pasó a una variable de entorno, se sacó la carpeta `node_modules` que estaba subida y se cambió `react-weathericons` por un componente propio. El funcionamiento y el aspecto de la app son los mismos.
