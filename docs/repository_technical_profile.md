# Repository Technical Profile

## Executive Summary

- **Nombre del Proyecto:** VeriSource (`VeriSource-hub`)
- **Propósito Principal:** Plataforma web Single-Page Application (SPA) orientada a la centralización, categorización, filtrado y búsqueda de recursos de inteligencia de fuentes abiertas (OSINT), análisis de redes sociales, motores de búsqueda, reputación de identidades y ciberseguridad. Integra además un asistente cliente con Inteligencia Artificial (basado en Google Gemini) para la generación de planes de investigación OSINT y consultas de Google Dorking.
- **Madurez:** Producto en fase de MVP funcional / Producción activa (Versión `1.0.0`, documentada en febrero de 2026).
- **Tamaño Aproximado:** ~1,500 líneas de código fuente en JavaScript (React JSX), CSS y configuraciones. Proyecto compacto con ~12 archivos de código/configuración principales.
- **Calidad de Ingeniería Global:** Media. Presenta una arquitectura de UI limpia basada en componentes y hooks personalizados de React, internacionalización (i18n) multilenguaje, soporte para temas (claro/oscuro), persistencia local en `localStorage` y optimizaciones de empaquetado en Vite (`manualChunks`). No obstante, carece por completo de suite de pruebas automatizadas, mantiene clave API/lógica de IA en el cliente de forma directa, presenta duplicación de datasets de datos de herramientas entre archivos, y contiene archivos huérfanos/desconectados en el directorio raíz.

---

## Technology Stack

### Versions
- **Node.js Runtime (Entorno de Desarrollo/Build):** `>= 18.0.0` (Inferido por compatibilidad con Vite 7 y React 18).
- **React / React DOM:** `^18.2.0`
- **Vite:** `^7.3.1` (con `@vitejs/plugin-react` `^4.0.3`)
- **Tailwind CSS:** `^3.3.3`
- **PostCSS:** `^8.4.27`
- **Autoprefixer:** `^10.4.14`
- **ESLint:** `^8.45.0`
- **Lucide React:** `^0.263.1`
- **Vercel CLI (Dev Dependency):** `^50.15.0`

### Frontend
- **UI Framework:** React 18.2.0 (JSX, modo estricto `StrictMode`).
- **Router:** Sin librería de enrutamiento externa (React Router no instalado). La navegación entre secciones y categorías es gestionada internamente mediante estado reactivo (`activeCategory`, `showFavorites`, `showHistory`, `isAiActive`).
- **State Management:** Estado nativo de React (`useState`, `useMemo`, `useCallback`, `useEffect`) complementado con custom hooks (`useTheme`, `useFavorites`, `useSearchHistory`, `useKeyboardShortcuts`, `useDebouncedSearch`) y sincronización automática en `localStorage` del navegador. Context API para i18n (`LanguageProvider`).
- **Forms & Validation:** Formularios controlados de React con filtrado dinámico en memoria y validación básica de cadenas (longitud mínima y trim).
- **Styling Solution:** Tailwind CSS 3.3.3 con PostCSS y directivas CSS personalizadas (`@tailwind base`, `@tailwind components`, `@tailwind utilities`). Efectos CSS de diseño moderno (Glassmorphism, Scrollbar personalizada, texto con gradientes, estados esqueleto/loading).
- **Design System:** Paleta personalizada configurada en `tailwind.config.js` (`VeriSource` basada en azul/sky y `cyber` basada en verde), tipografía importada de Google Fonts (`Inter` para sans-serif, `Fira Code` para monospace).
- **Animation Libraries:** Transiciones nativas CSS y fotogramas clave (keyframes) de Tailwind (`fade-in`, `slide-up`, `pulse-glow`, `float`).
- **Charts / Markdown / Rich Text / Accessibility:** No se identifican librerías de gráficos ni editores rich text. HTML5 semántico básico con soporte de accesibilidad estándar (atributos ARIA e índices de tabulación en botones/inputs).
- **Icons:** `lucide-react` (iconos vectoriales para categorías, herramientas, controles de interfaz y exportación).
- **Data Fetching & Caching:** Cliente HTTP nativo `fetch` para consumo directo de la API REST de Google Gemini (`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent`) con reintentos con backoff exponencial. Importación dinámica/lazy loading para datos estáticos (`import('./data/osint-data')`).
- **i18n:** Sistema de internacionalización propio basado en React Context (`LanguageContext.jsx` y `translations.js`), con detección del idioma del navegador (`navigator.language`), fallback automático (español/inglés) y persistencia en `localStorage`.

### Backend
- **Framework / API Style / Backend Stack:** N/A (Aplicación 100% cliente / Jamstack / SPA estática. No posee servidor backend dedicado ni servidor Node.js/Express/Next.js runtime).

### Mobile
- **Platform / Mobile Stack:** N/A (Diseño web responsive adaptable a dispositivos móviles mediante breakpoints de Tailwind CSS: `sm`, `md`, `lg`).

### Database
- **Engine / ORM / Persistence:** N/A (Sin base de datos SQL/NoSQL). Utiliza exclusivamente `localStorage` del navegador para guardar preferencias del usuario (`osint-hub-theme`, `VeriSource-hub-favorites`, `VeriSource-hub-search-history`, `VeriSource-hub-language`).

### Tooling
- **Compiler / Transpiler:** Esbuild (integrado internamente en Vite para la transformación de JSX/JS y minificación).
- **Linter:** ESLint 8.45.0 con plugins `eslint-plugin-react`, `eslint-plugin-react-hooks`, y `eslint-plugin-react-refresh`.
- **Formatter:** Reglas estándar de ESLint.
- **Build Cache / Incremental Compilation:** Caché de desarrollo de Vite almacenada en `node_modules/.vite`.
- **Code Generation / Bundling:** Vite 7 en conjunto con Rollup para la generación del bundle final en `dist/`, configurado con división de código manual (`manualChunks` para `react-vendor` e `icons`) y estructuración hashed de assets.

### Testing
- **Unit / Integration / UI Testing:** Ninguna herramienta de testing configurada (sin Jest, Vitest, Cypress, Playwright ni scripts de prueba en `package.json`).

### Infrastructure
- **Hosting / Cloud:** Vercel (Configurado como target principal, paquete `vercel` listado en dependencias de desarrollo, enlace de despliegue `verisource.vercel.app` en `README.md`).
- **CI/CD:** Sin integración CI/CD explícita configurada dentro del repositorio (sin directorio `.github/workflows`, `.gitlab-ci.yml` ni scripts automáticos de integración).

---

## Architecture

- **Estilo Arquitectónico:** Single-Page Application (SPA) monolítica del lado del cliente (Client-Side Rendering - CSR).
- **Patrón de Diseño:** UI modular basada en componentes de React, contenedores de contexto (React Context Provider) y desacoplamiento de lógica de estado mediante Custom Hooks.
- **Evidencia Técnica:**
  1. Punto de entrada principal en [main.jsx](file:///d:/Repositorios%20Oficial/verisource/src/main.jsx), que inicializa el tema y envuelve la aplicación en `<LanguageProvider>`.
  2. Orquestación central de UI y lógica en [App.jsx](file:///d:/Repositorios%20Oficial/verisource/src/App.jsx), manejando estados de filtrado, búsqueda, modales, atajos de teclado e integración directa con la API de Google Gemini.
  3. Carga diferida (lazy loading) de la base de datos de herramientas OSINT mediante importación dinámica en runtime (`import('./data/osint-data')`).
  4. Módulos auxiliares en `src/utils/` (`theme.js`, `hooks.js`, `preload.js`) para aislar la manipulación de `localStorage`, atajos de teclado y estrategias de precarga (`requestIdleCallback`).

---

## Repository Organization

- **Estrategia de Directorios:** Estructura plana y agrupada por dominio técnico dentro de `src/`.

```
verisource/
├── public/
│   └── favicon.svg                  # Icono de la aplicación
├── src/
│   ├── components/                  # Componentes secundarios de UI
│   │   ├── ExportTools.jsx          # Exportación de favoritos a JSON y Web Share
│   │   └── SearchHistory.jsx        # Historial de búsquedas recientes
│   ├── data/
│   │   └── osint-data.jsx           # Catálogo estructurado de herramientas OSINT
│   ├── i18n/
│   │   ├── LanguageContext.jsx      # Proveedor de contexto para i18n
│   │   └── translations.js          # Diccionario bilingüe (ES / EN)
│   ├── utils/
│   │   ├── hooks.js                 # Custom hooks (theme, favorites, history, shortcuts)
│   │   ├── preload.js               # Estrategias de precarga de módulos
│   │   └── theme.js                 # Constantes de tema, utilidades de almacenamiento
│   ├── App.jsx                      # Componente raíz y controlador principal
│   ├── index.css                    # Estilos globales, clases de Tailwind e imports de fuentes
│   └── main.jsx                     # Punto de arranque de React DOM
├── .gitattributes
├── .gitignore
├── index.html                       # Documento HTML principal y pantalla de carga
├── LICENSE                          # Licencia MIT
├── package.json                     # Manifiesto de dependencias y scripts de npm
├── package-lock.json                # Árbol de dependencias bloqueado
├── postcss.config.js                # Configuración de PostCSS (Tailwind, Autoprefixer)
├── README.md                        # Documentación básica de instalación y uso
├── synthetic_dataset_generator.mkd  # Archivo huérfano (prompts / datos red team)
├── tailwind.config.js               # Configuración de Tailwind CSS (colores, fuentes, keyframes)
├── vite.config.js                   # Configuración del empaquetador Vite y Rollup
└── wiki_md_borrar_a.md              # Archivo huérfano (documentación de otro proyecto Backend FastAPI)
```

---

## Engineering Conventions

- **Convenciones de Nombres:**
  - Componentes React y Contextos en `PascalCase` (`ExportTools.jsx`, `SearchHistory.jsx`, `LanguageContext.jsx`).
  - Hooks personalizados con prefijo `use` en `camelCase` (`useTheme`, `useFavorites`, `useSearchHistory`).
  - Archivos de utilidad, configuración y datos en `kebab-case` o `camelCase` (`osint-data.jsx`, `vite.config.js`).
  - Clases CSS personalizadas en `kebab-case` (`custom-scrollbar`, `card-hover`, `glass`).
- **Manejo de Errores:**
  - Operaciones con `localStorage` protegidas mediante bloques `try/catch` defensivos en `storage.get` / `storage.set` para evitar fallos si el almacenamiento está bloqueado.
  - Llamadas a la API de Gemini con mecanismo manual de reintentos (`maxRetries = 3`) mediante backoff exponencial (`Math.pow(2, retries) * 500`).
- **Estrategia Asíncrona:** Uso de sintaxis moderna ES2017+ (`async/await`, Promises nativas, importación dinámica `import()`, API `fetch`, y fallback a `requestIdleCallback` / `setTimeout` para precarga de componentes).
- **Atajos de Teclado (Keybindings):** Mapeo de teclas globales en `useEffect` (`Ctrl/Cmd + K` para foco en búsqueda, `Escape` para cerrar modales, `Ctrl/Cmd + Shift + F` para favoritos, `Ctrl/Cmd + Shift + H` para historial, `Ctrl/Cmd + Shift + D` para alternar tema oscuro/claro).

---

## Development Workflow

- **Flujo de Desarrollo Local:**
  1. Instalación de dependencias: `npm install`
  2. Servidor de desarrollo local: `npm run dev` (ejecuta Vite en puerto `3000` con Hot Module Replacement - HMR).
- **Flujo de Construcción (Build):**
  1. Comando de build: `npm run build` (ejecuta `vite build`, compila JSX, procesa CSS con Tailwind/PostCSS, divide chunks en Rollup y genera bundle optimizado en `dist/`).
- **Flujo de Calidad / Linting:**
  1. Análisis estático: `npm run lint` (ejecuta ESLint sobre archivos `.js` y `.jsx` con cero advertencias permitidas por configuración `--max-warnings 0`).
- **Flujo de Despliegue:**
  1. Despliegue en Vercel mediante integración continua de Git o CLI (`vercel`).

---

## External Integrations

- **Google Gemini API:** Modelo `gemini-2.5-flash-preview-09-2025` invocado mediante Endpoint REST HTTP (`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent`).
- **Vercel Platform:** Plataforma de hosting y despliegue para la SPA.
- **Google Fonts CDN:** Carga externa de las familias tipográficas `Inter` y `Fira Code`.

---

## Engineering Risks

- **Clave API Expuesta en el Cliente / Sin Variables de Entorno:** La función `callGemini` en [App.jsx](file:///d:/Repositorios%20Oficial/verisource/src/App.jsx#L542) define `const apiKey = ""` dentro del código cliente de React. No se utiliza `import.meta.env` para inyectar variables de entorno de Vite de forma segura, obligando al usuario final a editar el código fuente o arriesgando la exposición de credenciales en el navegador.
- **Duplicación de Datos del Catálogo:** El archivo [App.jsx](file:///d:/Repositorios%20Oficial/verisource/src/App.jsx#L46-L421) incluye una constante interna `VeriSource_DATA` de 375 líneas que duplica los datos estructurados presentes en [osint-data.jsx](file:///d:/Repositorios%20Oficial/verisource/src/data/osint-data.jsx), generando incoherencia de mantenimiento.
- **Ausencia Total de Pruebas Automatizadas:** El proyecto no dispone de pruebas unitarias, de integración ni de componentes de interfaz. Cualquier refactorización o cambio en el esquema de datos puede romper la UI sin detección previa en el build.
- **Componente Monolítico Elevado:** [App.jsx](file:///d:/Repositorios%20Oficial/verisource/src/App.jsx) concentra 1,238 líneas de código mezclando datos estáticos, estado de UI, manejadores de eventos de teclado, llamadas a APIs externas, lógica de filtrado y marcado JSX extenso.
- **Archivos Obsoletos / Huérfanos en la Raíz:** Presencia de archivos ajenos al proyecto en la raíz (`synthetic_dataset_generator.mkd` con ejemplos de jailbreaking y `wiki_md_borrar_a.md` con documentación de una API backend en Python/FastAPI), lo que agrega ruido al repositorio.
- **Versión de Vite Reciente / Desalineación de Tipos:** Dependencia de `vite` en versión `^7.3.1` mientras que `@types/react` se encuentra en versión `18.2.15`.

---

## Confidence Matrix

| Conclusión | Nivel de Confianza | Explicación |
|---|---|---|
| Arquitectura del proyecto (React SPA cliente) | **High** | Verificado directamente en `package.json`, `main.jsx`, `App.jsx` e `index.html`. |
| Stack de tecnologías y versiones exactas | **High** | Extraído directamente de las declaraciones en `package.json` y `package-lock.json`. |
| Inexistencia de backend / base de datos propia | **High** | Inspección completa del árbol de archivos y carpetas del repositorio. |
| Inexistencia de suite de tests | **High** | No se encontraron archivos `.test.js`, `.spec.js` ni librerías de pruebas instaladas. |
| Estrategia de despliegue en Vercel | **High** | Confirmado por la presencia de `vercel` en `package.json` y enlace de producción en `README.md`. |
| Uso de la API de Google Gemini para IA | **High** | Verificado en la función `callGemini` en `App.jsx` con el modelo `gemini-2.5-flash-preview`. |
| Presencia de archivos huérfanos / no relacionados | **High** | Inspección del contenido de `synthetic_dataset_generator.mkd` y `wiki_md_borrar_a.md`. |

---

# Engineering Fingerprint

```yaml
project:
  name: "VeriSource-hub"
  version: "1.0.0"
type: "Single-Page Application (SPA) / Open Source Intelligence (OSINT) Hub"
purpose: "Categorización, búsqueda, filtrado y marcado de herramientas OSINT con asistente IA integrado para generación de planes de investigación y Google Dorks"
maturity: "MVP / Production-ready frontend"
languages:
  - "JavaScript (ESNext / JSX)"
  - "HTML5"
  - "CSS3"
frameworks:
  - "React 18.2.0"
runtimes:
  - "Browser (Execution)"
  - "Node.js (Build-time)"
sdk: []
package_managers:
  - "npm"
build_systems:
  - "Vite 7.3.1"
  - "Rollup"
  - "PostCSS 8.4.27"
dependency_managers:
  - "npm (package-lock.json v3)"
architecture: "Client-Side Rendered (CSR) Monolithic SPA"
patterns:
  - "Component-Driven UI"
  - "React Context API (i18n)"
  - "Custom React Hooks"
  - "Lazy Loading / Dynamic Import"
  - "LocalStorage State Persistence"
  - "Exponential Backoff Retry"
frontend:
  ui_framework: "React 18.2.0"
  router: "State-driven conditional rendering"
  state_management: "React useState + LocalStorage + Custom Hooks"
  forms: "Controlled React Components"
  styling: "Tailwind CSS 3.3.3"
  design_system: "Custom color tokens (VeriSource, Cyber) + Google Fonts (Inter, Fira Code)"
  animations: "Tailwind Keyframe Animations & CSS Transitions"
  icons: "Lucide React 0.263.1"
  data_fetching: "Native fetch API"
  i18n: "Custom Context Provider (Spanish/English)"
backend: null
mobile: null
database:
  engine: "Browser LocalStorage"
  orm: null
testing: null
tooling:
  compiler: "Esbuild (via Vite)"
  linter: "ESLint 8.45.0"
  formatter: "ESLint"
  bundler: "Vite / Rollup"
quality_tools:
  - "ESLint (eslint-plugin-react, eslint-plugin-react-hooks, eslint-plugin-react-refresh)"
ci_cd: null
deployment:
  platform: "Vercel"
  cli: "vercel 50.15.0"
cloud:
  hosting: "Vercel"
external_services:
  - "Google Gemini API (gemini-2.5-flash-preview-09-2025)"
  - "Google Fonts CDN"
important_libraries:
  - "lucide-react"
  - "react"
  - "react-dom"
  - "tailwindcss"
  - "vite"
repository_structure:
  src:
    components: "Componentes secundarios UI (ExportTools, SearchHistory)"
    data: "Dataset estático de herramientas OSINT (osint-data.jsx)"
    i18n: "Proveedor e historial de traducción (LanguageContext, translations)"
    utils: "Custom hooks y utilidades (theme, hooks, preload)"
  root: "Archivos de configuración (Vite, Tailwind, PostCSS, ESLint, package.json)"
engineering_conventions:
  naming: "PascalCase para componentes, camelCase para hooks/funciones, kebab-case para CSS"
  async: "Promises, async/await, dynamic imports, fetch API"
  error_handling: "Try-catch en almacenamiento local, reintentos exponenciales en cliente API"
  state_persistence: "LocalStorage con claves estandarizadas"
build_commands:
  - "npm run build"
run_commands:
  - "npm run dev"
  - "npm run preview"
test_commands:
  - "npm run lint"
minimum_versions:
  node: ">=18.0.0"
  npm: ">=9.0.0"
detected_risks:
  - "API Key de Gemini hardcodeada/vacía en el cliente en lugar de variables de entorno"
  - "Duplicación del catálogo de datos entre App.jsx y src/data/osint-data.jsx"
  - "Ausencia total de pruebas automatizadas (unit/integration/E2E)"
  - "Componente raíz App.jsx de gran tamaño (1,238 líneas)"
  - "Archivos huérfanos/desconectados en el directorio raíz (synthetic_dataset_generator.mkd, wiki_md_borrar_a.md)"
confidence:
  architecture: "High"
  tech_stack: "High"
  database: "High"
  testing: "High"
  deployment: "High"
  external_services: "High"
```
