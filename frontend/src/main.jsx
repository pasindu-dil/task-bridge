import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Global styles (Tailwind + theme) must load before any component CSS.
import '@/styles/index.css'
import App from '@/app/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
