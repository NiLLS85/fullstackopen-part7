import { useEffect, useState } from 'react'
import anecdoteService from '../services/anecdotes'

// Estado de un campo de formulario. Se usa así:
//   const { reset: resetContent, ...content } = useField('text')
//   <input {...content} />
// Al separar reset con la desestructuración, el input solo recibe
// type, value y onChange, y React no avisa de un atributo desconocido.
export const useField = (type) => {
  const [value, setValue] = useState('')

  const onChange = (event) => {
    setValue(event.target.value)
  }

  const reset = () => {
    setValue('')
  }

  return {
    type,
    value,
    onChange,
    reset,
  }
}

// Comunicación con el servidor de anécdotas (json-server en el puerto 3001)
export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])

  useEffect(() => {
    anecdoteService.getAll().then((data) => setAnecdotes(data))
  }, [])

  const addAnecdote = async (anecdote) => {
    const created = await anecdoteService.createNew(anecdote)
    setAnecdotes((current) => current.concat(created))
    return created
  }

  const deleteAnecdote = async (id) => {
    await anecdoteService.remove(id)
    setAnecdotes((current) => current.filter((a) => a.id !== id))
  }

  return { anecdotes, addAnecdote, deleteAnecdote }
}
