# Camera Station

NVR-style camera monitoring UI built with React, Vite, and Tailwind CSS.

## Views

- **Live Monitor** — real-time camera grid with 1×1 / 2×2 / 3×3 / 4×4 layouts, group filter, fullscreen mode, and live clock overlays
- **Configuration** — camera CRUD (name, IP, stream URL, protocol, resolution, group) and network settings (gateway, DNS, NTP, ports, bandwidth)

## Requirements

- Node.js 18+
- npm 9+

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Other Commands

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview

# Run the linter
npm run lint
```

## Project Structure

```
src/
├── components/
│   └── Sidebar.jsx       # Navigation sidebar
├── data/
│   └── cameras.js        # Seed data for cameras and network defaults
├── views/
│   ├── LiveView.jsx      # Camera grid monitor
│   └── ConfigView.jsx    # Camera and network configuration
├── App.jsx               # Root layout and routes
└── main.jsx              # Entry point
```
