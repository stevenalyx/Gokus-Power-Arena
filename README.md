# 🐉 Goku's Power Arena

Aplicación web desarrollada como proyecto académico (EV4) para el curso de Programación de Front-End en INACAP Curicó. Es una plataforma temática de Dragon Ball donde los usuarios pueden explorar torneos, blogs, galería de imágenes, registrarse, reservar su cupo a eventos y gestionar su perfil.

## 🚀 Tecnologías utilizadas

- **[React 19](https://react.dev/)** — Librería principal para la construcción de la interfaz mediante componentes.
- **[Vite 8](https://vitejs.dev/)** — Herramienta de build y servidor de desarrollo (hot reload rápido).
- **[React Router DOM 7](https://reactrouter.com/)** — Enrutamiento de páginas (Home, Torneos, Blog, Contacto, Información, Galería, Perfil).
- **[Bootstrap 5.3.8](https://getbootstrap.com/)** — Framework de estilos (cargado vía CDN), usado para la navbar y componentes responsivos.
- **CSS personalizado** — Estilos propios y animaciones en `App.css`, combinados con estilos en línea para detalles puntuales de cada componente.
- **Web Storage API (localStorage)** — Persistencia de datos del usuario (autenticación, reservas y perfil) directamente en el navegador, mediante un hook propio `useLocalStorage`.
- **ESLint** — Análisis estático de código para mantener buenas prácticas y detectar errores de estilo.
- **JavaScript (ES Modules)** — Base del proyecto, con hooks de React (`useState`, `useEffect`) para el manejo de estado y efectos.

## ✨ Funcionalidades principales

- Navegación completa entre secciones (Inicio, Torneos, Blog, Contacto, Información, Galería y Perfil).
- Sistema de registro y perfil de usuario con persistencia en `localStorage`.
- Formulario de reservas para torneos (`ReservaForm`).
- Contador regresivo en tiempo real para la fecha de los eventos (componente reutilizable `Countdown`).
- Galería de imágenes y sección de blogs con contenido temático.
- Diseño responsivo apoyado en Bootstrap.

## 📁 Estructura del proyecto

```
EV4/
├── public/                # Recursos estáticos (favicon, iconos)
├── src/
│   ├── assets/             # Imágenes y recursos del proyecto
│   ├── components/          # Componentes de React (Home, Torneos, Blogs, Galería, etc.)
│   ├── localStorage/         # Hook personalizado useLocalStorage
│   ├── App.jsx               # Componente raíz y definición de rutas
│   ├── App.css                # Estilos y animaciones personalizadas
│   ├── index.css
│   └── main.jsx                # Punto de entrada de la aplicación
├── index.html
├── package.json
└── vite.config.js
```

## 💎 Requisitos previos

Antes de instalar el proyecto, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (incluye `npm`)
- `git`

Para comprobar que todo esté instalado, ejecuta en tu terminal:

```bash
node --version
npm --version
git --version
```

> Si alguno de estos comandos no muestra una versión, reinstala la herramienta correspondiente.

## 📚 Instalación y ejecución

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/gokus-power-arena.git
   ```
2. Entra en la carpeta del proyecto:
   ```bash
   cd EV4
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Levanta el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre tu navegador en la URL indicada (por lo general `http://localhost:5173/`).

## 🟥 Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm install` | Instala las dependencias del proyecto (solo la primera vez) |
| `npm run dev` | Levanta el servidor de desarrollo local |
| `npm run build` | Genera la versión de producción del proyecto |
| `npm run preview` | Previsualiza la build de producción |
| `npm run lint` | Ejecuta ESLint para revisar errores de estilo y buenas prácticas |

Para detener el servidor, presiona `Ctrl + C` en la terminal.

## 👥 Equipo de desarrollo

- Benjamín C
- Constanza D
- Steven R

---

INACAP Curicó — 2026 — Analista Programador