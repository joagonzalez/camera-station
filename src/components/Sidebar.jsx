import { NavLink } from 'react-router-dom'
import { Video, Settings, Shield } from 'lucide-react'

const links = [
  { to: '/live', icon: Video, label: 'Live View' },
  { to: '/config', icon: Settings, label: 'Configuration' },
]

export default function Sidebar() {
  return (
    <aside className="w-16 flex flex-col items-center bg-[#111118] border-r border-gray-800 py-4 gap-2 z-10">
      <div className="mb-6">
        <Shield className="text-blue-500" size={24} />
      </div>
      {links.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          title={label}
          className={({ isActive }) =>
            `w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
              isActive
                ? 'bg-blue-600 text-white'
                : 'text-gray-500 hover:bg-gray-800 hover:text-gray-200'
            }`
          }
        >
          <Icon size={20} />
        </NavLink>
      ))}
    </aside>
  )
}
