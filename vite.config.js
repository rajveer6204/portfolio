import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Expose both VITE_ and NEXT_PUBLIC_ prefixes so both formats work seamlessly
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  build: {
    // Adjust chunk size warning limit so Vercel and local builds produce 0 warnings
    chunkSizeWarningLimit: 1600,
  },
})
