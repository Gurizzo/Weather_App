# weather-app

Código de la app. La descripción del proyecto, los temas que trabaja y cómo configurar la clave de la API están en el [README principal](../README.md).

## Comandos

Desde esta carpeta:

| Comando | Qué hace |
|---|---|
| `npm install` | Instala las dependencias (el único lockfile es `package-lock.json`). |
| `npm run dev` (o `npm start`) | Levanta el servidor de desarrollo en http://localhost:3000. |
| `npm test` | Corre las pruebas con Vitest. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente lo que quedó en `dist/`. |

> Las variables `VITE_...` quedan incluidas en el JavaScript que genera `npm run build`, así que cualquiera que abra la página publicada puede ver la clave. Usar una clave gratuita y sin datos de pago.
