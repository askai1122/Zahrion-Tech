import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: { proxy: { '/api': 'http://localhost:5000' } },
  // The build-time renderer bundles everything so it runs in plain Node without interop problems.
  ssr: { noExternal: true },
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: isSsrBuild ? {} : {
      output: {
        // Long-lived vendor chunks cache across deploys; the app chunk changes with every content update.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/framer-motion|motion-dom|motion-utils/.test(id)) return 'vendor-motion'
          if (/react-router|@remix-run/.test(id)) return 'vendor-router'
          if (/lucide-react/.test(id)) return 'vendor-icons'
          if (/react-dom|\/react\/|scheduler|react-helmet-async|react-hot-toast|goober/.test(id)) return 'vendor-react'
        },
      },
    },
  },
}))
