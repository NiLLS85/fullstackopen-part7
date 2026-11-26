import { useNavigate } from 'react-router-dom'

import LoginForm from '../components/LoginForm'
import { useNotify } from '../contexts/NotificationContext'
import { useAuth } from '../contexts/UserContext'

const LoginPage = () => {
  const { login } = useAuth()
  const notify = useNotify()
  const navigate = useNavigate()

  const handleLogin = async credentials => {
    try {
      const user = await login(credentials)
      notify(`welcome ${user.name}`)
      navigate('/')
      return true
    } catch {
      notify('wrong username or password', 'error')
      return false
    }
  }

  return <LoginForm onLogin={handleLogin} />
}

export default LoginPage
