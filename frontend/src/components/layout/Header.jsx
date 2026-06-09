import { useAuthStore } from '@/stores/authStore'
import { useNavigate } from 'react-router-dom'

export default function Header() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-bold text-primary-600">MindLift</h1>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-600">
          Welcome, <span className="font-semibold">{user?.firstName || 'User'}</span>
        </span>
        <button
          onClick={handleLogout}
          className="btn btn-outline text-sm"
        >
          Logout
        </button>
      </div>
    </header>
  )
}
