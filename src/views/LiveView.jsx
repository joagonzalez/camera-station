import { useState, useEffect, useRef } from 'react'
import {
  LayoutGrid, Maximize2, Minimize2, ChevronDown,
  Wifi, WifiOff, Clock, RefreshCw
} from 'lucide-react'
import { INITIAL_CAMERAS } from '../data/cameras'

const LAYOUT_OPTIONS = [
  { label: '1×1', cols: 1, max: 1 },
  { label: '2×2', cols: 2, max: 4 },
  { label: '3×3', cols: 3, max: 9 },
  { label: '4×4', cols: 4, max: 16 },
]

const GROUPS = ['All', 'Indoor', 'Outdoor', 'Entrance']

const TILE_COLORS = [
  '#0d1b2a', '#1a1035', '#0d2217', '#1a1a1a',
  '#1a0d2a', '#0d1a1a', '#2a1a0d', '#101a10',
]

function useClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  return time
}

function CameraFeed({ camera, onClick, isFullscreen }) {
  const time = useClock()
  const [blink, setBlink] = useState(true)

  useEffect(() => {
    if (camera.status !== 'online') return
    const t = setInterval(() => setBlink(b => !b), 1200)
    return () => clearInterval(t)
  }, [camera.status])

  const bg = TILE_COLORS[camera.id % TILE_COLORS.length]

  return (
    <div
      className="relative w-full h-full overflow-hidden cursor-pointer group rounded border border-gray-800 hover:border-blue-500 transition-colors"
      style={{ background: bg }}
      onClick={() => onClick(camera)}
    >
      {camera.status === 'online' ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center opacity-20 select-none pointer-events-none">
            <div className="text-4xl font-mono text-green-400">●</div>
            <div className="text-xs text-gray-400 mt-1">{camera.resolution}</div>
          </div>
          {/* Simulated scanline */}
          <div
            className="absolute left-0 right-0 h-px bg-green-500 opacity-10 transition-all"
            style={{ top: `${((time.getSeconds() % 10) / 10) * 100}%` }}
          />
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <WifiOff className="text-red-600 mx-auto mb-1" size={isFullscreen ? 48 : 24} />
            <p className="text-red-500 text-xs font-mono">NO SIGNAL</p>
          </div>
        </div>
      )}

      {/* Camera name bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-black/70 px-2 py-1 flex items-center justify-between">
        <span className="text-xs text-gray-300 font-mono truncate">{camera.name}</span>
        <span className="text-xs text-gray-500 font-mono">
          {time.toLocaleTimeString('en-GB')}
        </span>
      </div>

      {/* Status dot */}
      <div className="absolute top-2 left-2 flex items-center gap-1">
        <span
          className={`w-2 h-2 rounded-full ${
            camera.status === 'online'
              ? blink ? 'bg-green-400' : 'bg-green-600'
              : 'bg-red-600'
          }`}
        />
        {camera.status === 'online' && (
          <span className="text-[10px] text-green-400 font-mono">LIVE</span>
        )}
      </div>

      {/* IP overlay */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-[10px] text-gray-400 font-mono bg-black/60 px-1 rounded">
          {camera.ip}
        </span>
      </div>

      {/* Fullscreen hint */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <Maximize2 className="text-white drop-shadow" size={20} />
      </div>
    </div>
  )
}

function FullscreenModal({ camera, onClose }) {
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!camera) return null
  return (
    <div
      className="fixed inset-0 z-50 bg-black flex flex-col"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-4 py-2 bg-[#111118] border-b border-gray-800">
        <div className="flex items-center gap-3">
          {camera.status === 'online'
            ? <Wifi className="text-green-400" size={16} />
            : <WifiOff className="text-red-500" size={16} />}
          <span className="text-white font-semibold">{camera.name}</span>
          <span className="text-gray-500 text-sm font-mono">{camera.ip}</span>
          <span className="text-gray-600 text-xs font-mono">{camera.streamUrl}</span>
        </div>
        <button
          className="text-gray-400 hover:text-white transition-colors"
          onClick={onClose}
        >
          <Minimize2 size={20} />
        </button>
      </div>
      <div className="flex-1 flex items-center justify-center" onClick={e => e.stopPropagation()}>
        <div className="w-full h-full max-w-7xl mx-auto p-4">
          <div className="w-full h-full">
            <CameraFeed camera={camera} onClick={() => {}} isFullscreen />
          </div>
        </div>
      </div>
      <div className="px-4 py-1 bg-[#111118] border-t border-gray-800 text-xs text-gray-600 font-mono">
        Press ESC or click header to close · {camera.protocol} · {camera.resolution}
      </div>
    </div>
  )
}

export default function LiveView() {
  const [layout, setLayout] = useState(LAYOUT_OPTIONS[1])
  const [group, setGroup] = useState('All')
  const [fullscreen, setFullscreen] = useState(null)
  const [lastRefresh, setLastRefresh] = useState(new Date())

  const filtered = INITIAL_CAMERAS.filter(
    c => group === 'All' || c.group === group
  )
  const visible = filtered.slice(0, layout.max)
  const online = INITIAL_CAMERAS.filter(c => c.status === 'online').length

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f]">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#111118] border-b border-gray-800 shrink-0">
        <div className="flex items-center gap-4">
          <h1 className="text-white font-semibold text-sm tracking-wider uppercase">
            Live Monitor
          </h1>
          <div className="flex items-center gap-1 text-xs text-gray-500 font-mono">
            <span className="text-green-400 font-bold">{online}</span>
            <span>/ {INITIAL_CAMERAS.length} online</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Group filter */}
          <div className="flex items-center gap-1 bg-[#1a1a2e] rounded px-2 py-1">
            <ChevronDown size={12} className="text-gray-500" />
            <select
              value={group}
              onChange={e => setGroup(e.target.value)}
              className="bg-transparent text-gray-300 text-xs outline-none cursor-pointer"
            >
              {GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>

          {/* Layout picker */}
          <div className="flex items-center gap-1 bg-[#1a1a2e] rounded p-1">
            <LayoutGrid size={12} className="text-gray-500 mr-1" />
            {LAYOUT_OPTIONS.map(opt => (
              <button
                key={opt.label}
                onClick={() => setLayout(opt)}
                className={`px-2 py-0.5 text-xs rounded font-mono transition-colors ${
                  layout.label === opt.label
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Refresh */}
          <button
            onClick={() => setLastRefresh(new Date())}
            className="flex items-center gap-1 text-gray-500 hover:text-gray-300 transition-colors text-xs"
            title="Refresh"
          >
            <RefreshCw size={14} />
          </button>

          <div className="flex items-center gap-1 text-gray-600 text-xs font-mono">
            <Clock size={11} />
            <span>{lastRefresh.toLocaleTimeString('en-GB')}</span>
          </div>
        </div>
      </div>

      {/* Camera grid */}
      <div className="flex-1 overflow-hidden p-2">
        {visible.length === 0 ? (
          <div className="flex h-full items-center justify-center text-gray-600 text-sm">
            No cameras in this group.
          </div>
        ) : (
          <div
            className="h-full grid gap-2"
            style={{
              gridTemplateColumns: `repeat(${layout.cols}, 1fr)`,
              gridTemplateRows: `repeat(${Math.ceil(visible.length / layout.cols)}, 1fr)`,
            }}
          >
            {visible.map(cam => (
              <CameraFeed
                key={cam.id}
                camera={cam}
                onClick={setFullscreen}
                isFullscreen={false}
              />
            ))}
          </div>
        )}
      </div>

      {fullscreen && (
        <FullscreenModal camera={fullscreen} onClose={() => setFullscreen(null)} />
      )}
    </div>
  )
}
