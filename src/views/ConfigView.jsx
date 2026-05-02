import { useState } from 'react'
import {
  Camera, Network, Plus, Trash2, Pencil, Save,
  X, CheckCircle, XCircle, ChevronDown
} from 'lucide-react'
import { INITIAL_CAMERAS, NETWORK_DEFAULTS } from '../data/cameras'

const PROTOCOLS = ['RTSP', 'HTTP', 'ONVIF']
const RESOLUTIONS = ['1920x1080', '1280x720', '640x480']
const GROUPS = ['Indoor', 'Outdoor', 'Entrance']

function Badge({ online }) {
  return online
    ? <span className="flex items-center gap-1 text-green-400 text-xs"><CheckCircle size={12} />Online</span>
    : <span className="flex items-center gap-1 text-red-500 text-xs"><XCircle size={12} />Offline</span>
}

function CameraModal({ camera, onSave, onClose }) {
  const [form, setForm] = useState(
    camera ?? {
      id: Date.now(),
      name: '',
      ip: '',
      streamUrl: '',
      protocol: 'RTSP',
      resolution: '1920x1080',
      group: 'Indoor',
      status: 'offline',
    }
  )

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
      <div className="bg-[#16161f] border border-gray-700 rounded-xl w-full max-w-lg shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-800">
          <h2 className="text-white font-semibold">
            {camera ? 'Edit Camera' : 'Add Camera'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 grid grid-cols-2 gap-4">
          <Field label="Camera Name" value={form.name} onChange={v => set('name', v)} />
          <Field label="IP Address" value={form.ip} onChange={v => set('ip', v)} placeholder="192.168.1.x" />
          <div className="col-span-2">
            <Field label="Stream URL" value={form.streamUrl} onChange={v => set('streamUrl', v)} placeholder="rtsp://..." />
          </div>
          <SelectField label="Protocol" value={form.protocol} onChange={v => set('protocol', v)} options={PROTOCOLS} />
          <SelectField label="Resolution" value={form.resolution} onChange={v => set('resolution', v)} options={RESOLUTIONS} />
          <SelectField label="Group" value={form.group} onChange={v => set('group', v)} options={GROUPS} />
          <SelectField
            label="Status"
            value={form.status}
            onChange={v => set('status', v)}
            options={['online', 'offline']}
          />
        </div>

        <div className="flex justify-end gap-2 px-5 py-4 border-t border-gray-800">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(form)}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
          >
            <Save size={14} /> Save
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-xs text-gray-500 mb-1">{label}</label>
      <input
        className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 outline-none focus:border-blue-500 transition-colors font-mono"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-xs text-gray-500 mb-1">{label}</label>
      <div className="relative">
        <select
          className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 outline-none focus:border-blue-500 transition-colors appearance-none font-mono cursor-pointer"
          value={value}
          onChange={e => onChange(e.target.value)}
        >
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
      </div>
    </div>
  )
}

function CamerasTab() {
  const [cameras, setCameras] = useState(INITIAL_CAMERAS)
  const [modal, setModal] = useState(null) // null | 'new' | camera obj

  const save = (cam) => {
    setCameras(prev =>
      prev.find(c => c.id === cam.id)
        ? prev.map(c => c.id === cam.id ? cam : c)
        : [...prev, cam]
    )
    setModal(null)
  }

  const remove = (id) => {
    if (!window.confirm('Remove this camera?')) return
    setCameras(prev => prev.filter(c => c.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">{cameras.length} cameras configured</p>
        <button
          onClick={() => setModal('new')}
          className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
        >
          <Plus size={14} /> Add Camera
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800 text-gray-500 text-xs uppercase">
              <th className="text-left px-4 py-3 font-medium">Name</th>
              <th className="text-left px-4 py-3 font-medium">IP</th>
              <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Stream URL</th>
              <th className="text-left px-4 py-3 font-medium">Protocol</th>
              <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Group</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {cameras.map((cam, i) => (
              <tr
                key={cam.id}
                className={`border-b border-gray-800 last:border-0 hover:bg-gray-900/50 transition-colors ${
                  i % 2 === 0 ? 'bg-transparent' : 'bg-gray-900/20'
                }`}
              >
                <td className="px-4 py-3 text-gray-200 font-medium">{cam.name}</td>
                <td className="px-4 py-3 text-gray-400 font-mono text-xs">{cam.ip}</td>
                <td className="px-4 py-3 text-gray-600 font-mono text-xs hidden md:table-cell max-w-xs truncate">
                  {cam.streamUrl}
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded font-mono">
                    {cam.protocol}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500 text-xs hidden sm:table-cell">{cam.group}</td>
                <td className="px-4 py-3"><Badge online={cam.status === 'online'} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2 justify-end">
                    <button
                      onClick={() => setModal(cam)}
                      className="text-gray-600 hover:text-blue-400 transition-colors"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => remove(cam.id)}
                      className="text-gray-600 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal !== null && (
        <CameraModal
          camera={modal === 'new' ? null : modal}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}

function NetworkTab() {
  const [net, setNet] = useState(NETWORK_DEFAULTS)
  const [saved, setSaved] = useState(false)
  const set = (k, v) => setNet(n => ({ ...n, [k]: v }))

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const Section = ({ title, children }) => (
    <div className="mb-6">
      <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3 font-medium">{title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
    </div>
  )

  return (
    <div>
      <Section title="IP Configuration">
        <Field label="Default Gateway" value={net.gateway} onChange={v => set('gateway', v)} />
        <Field label="Subnet Mask" value={net.subnetMask} onChange={v => set('subnetMask', v)} />
        <Field label="Primary DNS" value={net.dns1} onChange={v => set('dns1', v)} />
        <Field label="Secondary DNS" value={net.dns2} onChange={v => set('dns2', v)} />
      </Section>

      <Section title="Time & Sync">
        <Field label="NTP Server" value={net.ntpServer} onChange={v => set('ntpServer', v)} />
      </Section>

      <Section title="Streaming">
        <Field label="RTSP Port" value={net.rtspPort} onChange={v => set('rtspPort', v)} />
        <Field label="HTTP Port" value={net.httpPort} onChange={v => set('httpPort', v)} />
        <div className="sm:col-span-2">
          <label className="block text-xs text-gray-500 mb-1">
            Bandwidth Limit (Mbps)
          </label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={10}
              max={1000}
              step={10}
              value={net.bandwidthLimit}
              onChange={e => set('bandwidthLimit', e.target.value)}
              className="flex-1 accent-blue-500"
            />
            <span className="text-sm text-blue-400 font-mono w-16 text-right">
              {net.bandwidthLimit} Mbps
            </span>
          </div>
        </div>
      </Section>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-5 py-2 text-sm rounded-lg transition-all ${
            saved
              ? 'bg-green-600 text-white'
              : 'bg-blue-600 hover:bg-blue-500 text-white'
          }`}
        >
          {saved ? <><CheckCircle size={14} /> Saved</> : <><Save size={14} /> Apply Changes</>}
        </button>
      </div>
    </div>
  )
}

const TABS = [
  { id: 'cameras', label: 'Cameras', icon: Camera },
  { id: 'network', label: 'Network', icon: Network },
]

export default function ConfigView() {
  const [tab, setTab] = useState('cameras')

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f]">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#111118] border-b border-gray-800 shrink-0">
        <h1 className="text-white font-semibold text-sm tracking-wider uppercase">
          Configuration
        </h1>
      </div>

      <div className="flex-1 overflow-auto p-6 max-w-5xl mx-auto w-full">
        {/* Tab bar */}
        <div className="flex gap-1 mb-6 bg-[#111118] p-1 rounded-xl w-fit border border-gray-800">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${
                tab === id
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {tab === 'cameras' && <CamerasTab />}
        {tab === 'network' && <NetworkTab />}
      </div>
    </div>
  )
}
