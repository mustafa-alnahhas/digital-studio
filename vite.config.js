import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Allow all network interfaces
    port: 5173,
    // Optional: Enable if you have CORS issues
    cors: true,
  }
})