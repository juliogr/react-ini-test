# React + Vite + TypeScript (Login + Dashboard)

Proyecto base con:
- Vite + React + TypeScript
- ESLint + Prettier
- CSS básico (sin frameworks)
- Login de ejemplo (admin / 1234)
- Dashboard con menú lateral y rutas protegidas

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Estructura

- `src/pages/Login.tsx`: Login con autenticación simulada (localStorage)
- `src/pages/Dashboard.tsx`: Layout con Sidebar, Header y páginas internas
- `src/router/AppRouter.tsx`: Rutas (incluye ruta privada)
- `src/index.css`: Estilos base

## Notas

- Credenciales demo: **admin / 1234**
- Puedes reemplazar la lógica de `localStorage` por un flujo real de backend más adelante.