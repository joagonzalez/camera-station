import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import LiveView from './views/LiveView'
import ConfigView from './views/ConfigView'

export default function App() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0a0a0f]">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<Navigate to="/live" replace />} />
          <Route path="/live" element={<LiveView />} />
          <Route path="/config" element={<ConfigView />} />
        </Routes>
      </main>
    </div>
  )
}
