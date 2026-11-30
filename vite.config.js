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
})
