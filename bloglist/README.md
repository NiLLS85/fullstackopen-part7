# bloglist (ejercicios 7.7 a 7.20)

Lista de blogs con el servidor (Express y MongoDB) y el cliente (React y Vite) en el mismo repositorio:

```
bloglist/
  package.json   scripts para todo el proyecto
  server/        API REST (partes 4 y 7)
  client/        interfaz React (partes 5 y 7)
```

## Qué incluye

- **7.7 Mismo repositorio:** `npm run dev` arranca servidor y cliente a la vez con `concurrently`; `npm run build && npm start` compila el cliente y el servidor lo entrega desde `client/dist` en el puerto 3001.
- **7.8 Límite de error:** un `ErrorBoundary` envuelve las vistas y deja fuera la barra de navegación. Se reinicia al cambiar de ruta.
- **7.9 Rutas inexistentes:** ruta `*` con "page not found".
- **7.10 Prettier:** configuración en `.prettierrc.json`, con `eslint-config-prettier` para que ESLint no choque con el formato.
- **7.11 a 7.14 React Query y Context:** avisos con `useReducer` y Context, blogs con React Query (ver, crear, dar _like_ y borrar) y usuario con sesión iniciada en Context.
- **7.15 Limpieza:** `src/services/persistentUser.js` (`getUser`, `saveUser`, `removeUser`) es el único que usa `localStorage`, y los formularios usan el hook `useField`.
- **7.16 y 7.17 Usuarios:** tabla con cada usuario y su número de blogs, y página de cada usuario con sus blogs.
- **7.18 y 7.19 Comentarios:** comentarios anónimos con `POST /api/blogs/:id/comments`, que se ven al momento y se guardan en el servidor.
- **7.20 Estilos:** Material UI en las vistas nuevas.

## Uso

```bash
npm run install:all
cp server/.env.example server/.env   # y poner MONGODB_URI, TEST_MONGODB_URI y SECRET
npm run dev                          # desarrollo
npm run build && npm start           # producción en http://localhost:3001
npm test                             # pruebas del servidor y del cliente
npm run lint
npm run format
```
