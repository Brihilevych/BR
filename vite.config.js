import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/BR/',
  plugins: [react()],
  server: {
    allowedHosts: ['52715586-490f-4f03-aa89-86639e2c73fd--5173.southcentralus.adcproxy.io'],
  },
})
