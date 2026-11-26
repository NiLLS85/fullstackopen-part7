import { useState } from 'react'

// Estado de un campo de formulario. Se usa así:
//   const { reset: resetTitle, ...title } = useField('text')
//   <TextField label="title" {...title} />
// reset se separa para que no llegue como atributo al input.
export const useField = (type = 'text') => {
  const [value, setValue] = useState('')

  const onChange = event => setValue(event.target.value)
  const reset = () => setValue('')

  return { type, value, onChange, reset }
}
