// Único punto de la aplicación que toca localStorage (ejercicio 7.15)
const STORAGE_KEY = 'loggedBlogappUser'

const getUser = () => {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : null
}

const saveUser = user => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

const removeUser = () => {
  window.localStorage.removeItem(STORAGE_KEY)
}

export default { getUser, saveUser, removeUser }
