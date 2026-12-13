import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './css/variables.css'
import './css/layout.css'
import './css/components.css'
import './css/games.css'
import './css/game-page.css'
import App from './App'

const container = document.getElementById('root')
if (!container) throw new Error('Root element #root not found')

// Old links looked like /#/About, so rewrite them to /About
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', import.meta.env.BASE_URL + window.location.hash.slice(2))
}

createRoot(container).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)