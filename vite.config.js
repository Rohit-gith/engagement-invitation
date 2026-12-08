import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Purane phones/browsers (≈2020 ke baad wale) par bhi chale
const legacyTargets = ['es2020', 'chrome87', 'edge88', 'firefox78', 'safari14']

export default defineConfig({
  plugins: [react()],
  server: {
    open: true, // npm run dev chalate hi browser apne aap khul jayega
    port: 5173,
    host: true, // same WiFi par mobile se bhi dekh sakte ho
  },
  build: {
    target: legacyTargets,
    cssTarget: legacyTargets,
  },
})
