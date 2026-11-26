import { createContext, useContext, useReducer, useRef } from 'react'

const NotificationContext = createContext()

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SHOW':
      return action.payload
    case 'HIDE':
      return null
    default:
      return state
  }
}

export const NotificationContextProvider = ({ children }) => {
  const [notification, dispatch] = useReducer(notificationReducer, null)
  const timeoutRef = useRef()

  const notify = (text, type = 'success', seconds = 5) => {
    clearTimeout(timeoutRef.current)
    dispatch({ type: 'SHOW', payload: { text, type } })
    timeoutRef.current = setTimeout(
      () => dispatch({ type: 'HIDE' }),
      seconds * 1000
    )
  }

  return (
    <NotificationContext.Provider value={{ notification, notify }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () =>
  useContext(NotificationContext).notification

export const useNotify = () => useContext(NotificationContext).notify
