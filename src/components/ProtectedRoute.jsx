import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function ProtectedRoute({ rol, children }) {
  const auth = useAuth()
  const roles = Array.isArray(rol) ? rol : [rol]

  if (!auth) return <Navigate to="/login" replace />
  if (auth.cargando) return <p role="status">Cargando…</p>
  if (!auth.perfil) return <Navigate to="/login" replace />
  if (!roles.includes(auth.perfil.rol)) return <Navigate to="/" replace />
  return children
}

export default ProtectedRoute
