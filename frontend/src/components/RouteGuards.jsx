import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth-context'

const LoadingScreen = () => (
  <div className='flex w-full items-center justify-center py-20'>
    <span className='h-6 w-6 animate-spin rounded-full border-2 border-slate-300 border-t-emerald-600' />
  </div>
)

// For pages that require a session (e.g. the dashboard).
export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingScreen />
  if (!user) return <Navigate to='/login' replace state={{ from: location }} />

  return children
}

// For pages that a logged-in user shouldn't see (login, signup, ...).
export const PublicOnlyRoute = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) return <LoadingScreen />
  if (user) return <Navigate to='/' replace />

  return children
}
