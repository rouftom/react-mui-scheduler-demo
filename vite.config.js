import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/react-mui-scheduler-demo/',
  plugins: [react()],
  server: {
    port: 3000
  }
})
