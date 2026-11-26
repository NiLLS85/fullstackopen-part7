# routed-anecdotes (ejercicios 7.1 a 7.6)

Aplicación de anécdotas con React Router y hooks propios, en `src/hooks/index.js`:

- `useField(type)`: estado de un campo de formulario con `type`, `value`, `onChange` y `reset`. En el formulario se separa `reset` al desestructurar (`const { reset: resetContent, ...content } = useField('text')`), así el `<input {...content} />` no recibe un atributo desconocido.
- `useAnecdotes()`: carga las anécdotas del servidor y expone `addAnecdote` y `deleteAnecdote`. `AnecdoteList` y `CreateNew` lo usan directamente, sin recibir props desde `App`.

```bash
npm install
npm run server   # json-server en http://localhost:3001
npm run dev
```
