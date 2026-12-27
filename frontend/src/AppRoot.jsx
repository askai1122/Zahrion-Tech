import React from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'

// Provider tree shared by the browser entry (main.jsx) and the build-time renderer (entry-server.jsx).
// `router` is BrowserRouter in the browser and StaticRouter at build time, so the markup is identical
// and React can hydrate the prerendered HTML instead of throwing it away.
export default function AppRoot({ router: Router, routerProps, helmetContext }) {
  return (
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <Router {...routerProps}>
          <ThemeProvider>
            <App />
            <Toaster position="bottom-right" toastOptions={{
              style: { background: '#0f172a', color: '#e2e8f0', border: '1px solid #1e293b' }
            }} />
          </ThemeProvider>
        </Router>
      </HelmetProvider>
    </React.StrictMode>
  )
}
