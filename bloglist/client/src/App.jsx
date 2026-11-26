import { Container } from '@mui/material'
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom'

import ErrorBoundary from './components/ErrorBoundary'
import NavBar from './components/NavBar'
import NotFound from './components/NotFound'
import Notification from './components/Notification'
import { useAuth, useUser } from './contexts/UserContext'
import BlogPage from './pages/BlogPage'
import BlogsPage from './pages/BlogsPage'
import CreateBlogPage from './pages/CreateBlogPage'
import LoginPage from './pages/LoginPage'
import UserPage from './pages/UserPage'
import UsersPage from './pages/UsersPage'

const App = () => {
  const user = useUser()
  const { logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  // La barra de navegación queda fuera del ErrorBoundary para que siga
  // funcionando si falla una vista. La key lo reinicia al cambiar de ruta.
  return (
    <div>
      <NavBar user={user} onLogout={handleLogout} />
      <Container sx={{ py: 3 }}>
        <Notification />
        <ErrorBoundary key={location.pathname}>
          <Routes>
            <Route path="/" element={<BlogsPage />} />
            <Route path="/blogs/:id" element={<BlogPage />} />
            <Route
              path="/create"
              element={
                user ? <CreateBlogPage /> : <Navigate replace to="/login" />
              }
            />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/:id" element={<UserPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ErrorBoundary>
      </Container>
    </div>
  )
}

export default App
