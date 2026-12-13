# Weather App

App web hecha en React que muestra el clima actual de varias ciudades (Montevideo, Washington, Bogotá, Ciudad de México, Madrid, Lima y Tokio) con los datos de la API de [OpenWeatherMap](https://openweathermap.org/api). Para cada ciudad muestra un ícono según el estado del tiempo, la temperatura en grados Celsius, la humedad y la velocidad del viento.

## Contexto

Es un **proyecto de práctica para aprender React**, hecho entre diciembre de 2019 y marzo de 2020 siguiendo un curso (en la historia de git hay commits como "Seccion 3" y "Seccion 4"). La app se armó con Create React App y es una sola pantalla: una lista de ciudades a la izquierda y un panel de detalle a la derecha, que quedó sin terminar.

## Demo

Las dos versiones muestran lo mismo: el clima de las 7 ciudades.

**Sin IA**: el código original, con Create React App ([rama `codigo-sin-ia-legacy`](https://github.com/Gurizzo/Weather_App/tree/codigo-sin-ia-legacy), [Release `sin-ia`](https://github.com/Gurizzo/Weather_App/releases/tag/sin-ia)).

![Demo de la versión original, sin IA](docs/demo-sin-ia.gif)

**Con IA**: la versión actual de `master`, migrada a Vite ([Release `v1.0.0`](https://github.com/Gurizzo/Weather_App/releases/tag/v1.0.0)).

![Captura de la versión actual, con el diseño nuevo y datos inventados](docs/captura.png)

La captura usa datos inventados (sin clave de API). Cada ciudad se pinta según la temperatura: celeste si hace frío (menos de 12 °C), verde si es templado y rojo si hace calor (26 °C o más). El GIF de abajo muestra el diseño anterior, antes del rediseño del 13/12/2026:

![Demo de la versión con IA, con el diseño anterior](docs/demo.gif)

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
| Librería de componentes visuales | Material-UI: `Typography`, `Button`, `Dialog` (el "Acerca de") y `CircularProgress` |
| Grilla responsive y media queries | `react-flexbox-grid` en la cabecera de `App`, CSS Grid y `@media` en [`styles.css`](weather-app/src/components/WeatherLocation/styles.css) |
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
    ├── App.jsx              Tablero: cabecera con el logo, tarjetas de ciudades y pie
    ├── App.test.jsx         Prueba de la pantalla principal (con fetch simulado)
    ├── constants/           URL de la API y estados del tiempo
    ├── Services/            Arma la URL de cada ciudad, transforma la respuesta y clasifica la temperatura (frío, templado, calor)
    └── components/
        ├── AcercaDe/        Pie con la atribución de OpenWeather y el panel "Acerca de"
        ├── IconoClima/      Ícono del clima (reemplaza a react-weathericons)
        ├── LogoGato/        Logo de Gurizzo (gato en un hexágono), dibujado en SVG propio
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

## Acerca de

Al pie de la lista de ciudades está la atribución de OpenWeather (logo, texto y enlace) y el botón **Acerca de**, que abre un panel con el nombre de la app, la versión (se toma de `weather-app/package.json` al compilar), el autor, el enlace a mi [portfolio](https://gurizzo.github.io/Portfolio/), el enlace a este repo y los créditos de abajo.

## Créditos

Lo que es de terceros. Tiene que coincidir con el panel "Acerca de" ([`src/components/AcercaDe/index.jsx`](weather-app/src/components/AcercaDe/index.jsx)).

| Qué | Nombre | Autor | Licencia | Fuente |
|---|---|---|---|---|
| Datos del clima | OpenWeather (API de clima actual) | OpenWeather Ltd. | ODbL, con atribución obligatoria ("Weather data provided by OpenWeather", su logo y un enlace a su sitio, que la app muestra al pie) | https://openweathermap.org/ · [licencia y atribución](https://openweathermap.org/faq) |
| Logo de OpenWeather (`weather-app/src/assets/logo-openweather.svg`, al pie y en el "Acerca de") | Logo de OpenWeather | OpenWeather Ltd. | Marca de OpenWeather; se usa sin modificar porque su atribución lo pide ([FAQ, "How should I credit OpenWeather?"](https://openweathermap.org/faq)). Su sitio no tiene una página de recursos de marca, así que el archivo es el del encabezado de su web, bajado el 13/12/2026 | https://openweathermap.org/payload/api/media/file/ow_logo.svg |
| Íconos del clima | Weather Icons 2.0.9 (desde cdnjs) | Erik Flowers (diseño original de Lukas Bischoff) | SIL OFL 1.1 (íconos) y MIT (CSS) | https://erikflowers.github.io/weather-icons/ |
| Fuente | Roboto (desde Google Fonts) | Christian Robertson, ParaType y Font Bureau | SIL OFL 1.1 | https://github.com/google/fonts/tree/main/ofl/roboto |
| Ícono de la pestaña (`favicon.ico`, `logo192.png`, `logo512.png`) | Logo de React de la plantilla de Create React App | Meta Platforms, Inc. | MIT | https://github.com/facebook/create-react-app |
| Librerías | React, Material-UI, react-flexbox-grid, convert-units y prop-types | Sus autores | MIT | Ver `weather-app/package.json` |

## Código original (sin IA)

La rama [`codigo-sin-ia-legacy`](https://github.com/Gurizzo/Weather_App/tree/codigo-sin-ia-legacy) tiene el código **tal como lo escribí yo, sin IA**, con Create React App. Es la versión para mirar si interesa ver cómo programaba React en ese momento.

`master` tiene además cambios hechos **con IA desde el 10/12/2026**, para mantener el proyecto: se migró de Create React App (abandonado) a Vite para cerrar las alertas de seguridad de las dependencias, la clave de la API pasó a una variable de entorno, se sacó la carpeta `node_modules` que estaba subida y se cambió `react-weathericons` por un componente propio. El funcionamiento es el mismo.

El 13/12/2026, también con IA, se sumó el "Acerca de" y se rediseñó la pantalla: fondo oscuro con líneas de escaneo, bordes naranja, franjas de advertencia, tarjetas con esquinas cortadas y colores según la temperatura, y el logo del gato al centro. Se sacó el panel de detalle gris, que estaba vacío.
