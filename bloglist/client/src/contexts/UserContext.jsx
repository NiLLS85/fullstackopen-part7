import { createContext, useContext, useReducer } from 'react'

import blogService from '../services/blogs'
import loginService from '../services/login'
import persistentUser from '../services/persistentUser'

const UserContext = createContext()

const userReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return action.payload
    case 'LOGOUT':
      return null
    default:
      return state
  }
}

// Recupera la sesión guardada al arrancar y deja el token listo para las peticiones
const initUser = () => {
  const user = persistentUser.getUser()
  blogService.setToken(user?.token)
  return user
}

export const UserContextProvider = ({ children }) => {
  const [user, dispatch] = useReducer(userReducer, null, initUser)

  const login = async credentials => {
    const loggedUser = await loginService.login(credentials)
    persistentUser.saveUser(loggedUser)
    blogService.setToken(loggedUser.token)
    dispatch({ type: 'LOGIN', payload: loggedUser })
    return loggedUser
  }

  const logout = () => {
    persistentUser.removeUser()
    blogService.setToken(null)
    dispatch({ type: 'LOGOUT' })
  }

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUser = () => useContext(UserContext).user

export const useAuth = () => {
  const { login, logout } = useContext(UserContext)
  return { login, logout }
}
