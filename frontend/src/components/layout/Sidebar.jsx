import { Link, useLocation } from 'react-router-dom'
import clsx from 'clsx'

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '📊' },
  { path: '/resources', label: 'Resources', icon: '📚' },
  { path: '/profile', label: 'Profile', icon: '👤' },
]

export default function Sidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 bg-white border-r border-slate-200 p-6">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-primary-600">MindLift</h2>
        <p className="text-xs text-slate-500 mt-1">Mental Wellness Platform</p>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={clsx(
              'block px-4 py-3 rounded-lg transition-colors',
              location.pathname === item.path
                ? 'bg-primary-100 text-primary-700 font-semibold'
                : 'text-slate-700 hover:bg-slate-100'
            )}
          >
            <span className="mr-2">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}
