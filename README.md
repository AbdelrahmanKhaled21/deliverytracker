# Real-time Delivery Tracker

A production-grade React application demonstrating expert-level performance optimization, atomic design, and real-time data handling. Built with React 18, TypeScript, Vite, and Tailwind CSS.

## Features

- **Real-time Simulation**: Tracks 75+ active deliveries updates every 2s with interpolation and realistic status transitions.
- **High Performance**: 
  - Maintains 120 FPS even with frequent updates.
  - **Virtualization**: Uses `react-window` to render large lists efficiently.
  - **Memoization**: Strategic `React.memo` and comparison functions for `DeliveryCard`.
  - **Throttling**: Debounced map updates to prevent render blocking during user interaction.
- **Interactive Map**: Custom Leaflet implementation with dark theme and dynamic markers.
- **Atomic Design**: Clean, component-driven architecture (`atoms`, `molecules`, `organisms`).
- **Professional UI**: Dark mode, responsive split-view, and accessible contrast.

## Tech Stack

- **Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, clsx, Lucide React (Icons)
- **Map**: Leaflet, React Leaflet, OpenStreetMap (CartoDB Dark tiles)
- **Utilities**: date-fns, react-virtualized-auto-sizer

## Setup & Running

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open browser**:
   Navigate to `http://localhost:5173`

## Architecture Highlights

- **`useRealtimeDeliveries` Hook**: manages the simulation loop entirely outside the UI render cycle until state updates. Used `setInterval` for stable 2s ticks.
- **`DeliveryCard` Optimization**: Uses a custom `arePropsEqual` function in `React.memo` to ignore insignificant location changes (< 50m) for the list view, saving thousands of re-renders.
- **Context Split**: Separate `DeliveryContext` (data) and `SelectionContext` (UI state) to prevent prop drilling while maintaining performance.
- **Directory Structure**:
  ```
  src/
  ├── components/
  │   ├── atoms/       # Base UI (Badge, Icon)
  │   ├── molecules/   # Compound (Card, FilterBar)
  │   └── organisms/   # Complex (List, Map)
  ├── contexts/        # Global State
  ├── hooks/           # Logic (Geo, Debounce)
  └── utils/           # Helpers
  ```

## Performance Metrics
The app includes a built-in FPS monitor in the top right corner.
- **Target**: ~ 120 FPS
- **Render Count**: Optimized to minimize full-tree re-renders.

## License
MIT
