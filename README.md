# HeyTrama

Sitio de **HeyTrama**, estudio independiente de diseño y desarrollo de sitios web, aplicaciones y software a medida en Argentina.

**Web:** https://www.heytrama.com

## Stack

- React 18, TypeScript 5 y React Router 6
- Vite 8
- Tailwind CSS 3 y Motion
- Vitest y React Testing Library
- ESLint, Husky y Commitlint

## Instalación

Requiere Node.js 20.19, 22.12 o 24 en adelante.

```bash
git clone https://github.com/nadiaescobbb/heytrama.git
cd heytrama
npm install
npm run dev
```

El sitio queda en `http://localhost:8080`.

El formulario de contacto envía consultas reales también en desarrollo. Para probarlo, simulá el envío.

## Comandos

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación y prerender en `dist/` |
| `npm run build:dev` | Compilación en modo development, sin prerender |
| `npm run preview` | Vista previa de la compilación |
| `npm run lint` | Análisis estático |
| `npm test` | Tests |
| `npm run test:watch` | Tests en modo watch |

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/pages` | Páginas |
| `src/components` | Secciones y componentes |
| `src/data` | Servicios y proyectos |
| `src/lib` | SEO y utilidades |
| `src/bot` | Motor de la cara animada |
| `src/test` | Tests del sitio |
| `scripts` | Prerender |
| `public` | Imágenes, video y tipografías |

## Rutas

| Ruta | Contenido |
|---|---|
| `/` | Página principal |
| `/diseno-desarrollo-web` | Diseño y desarrollo web |
| `/software-aplicaciones` | Software y aplicaciones |
| `/proyectos` | Proyectos |
| `*` | Página no encontrada |

`npm run build` genera `404.html` y el HTML de las cuatro primeras, con su título, descripción y datos estructurados, a partir de `src/lib/seo.ts`. Si se agrega una ruta, hay que sumarla ahí y en `public/sitemap.xml`.

`/__preview/mascota` existe solo en desarrollo.

## Diseño

Los tokens y los estilos de la home están en `src/index.css`.

- **Colores:** Bone `#FBFBFA`, tinta `#141312` y pieza `#E9E7E2`.
- **Títulos:** Fraunces.
- **Textos:** Aventa.

Fraunces y Aventa se sirven desde `public/fonts` en WOFF2; IBM Plex Mono, que usan algunos detalles, se carga desde Google Fonts.

## Variables de entorno

| Variable | Uso |
|---|---|
| `VITE_GA_MEASUREMENT_ID` | Identificador de Google Analytics 4. Es opcional: sin él no se registran visitas ni contactos. En producción se carga en Vercel. |

Las variables con prefijo `VITE_` quedan visibles en el navegador: no deben contener secretos.

## Commits y despliegue

Los commits siguen Conventional Commits, con los tipos y alcances de `.commitlintrc.json`. Los tests corren antes de cada commit; GitHub Actions corre lint, build y tests en cada push.

El sitio se despliega en Vercel.

## Licencia

© 2026 Nadia Escobar / HeyTrama. Todos los derechos reservados; ver `LICENSE`.

El motor de `src/bot` es de Jérémy Perret y se usa bajo licencia MIT; ver `src/bot/LICENSE`.
