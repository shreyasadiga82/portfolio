import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { EasterEggProvider } from './context/EasterEggProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <EasterEggProvider>
        <App />
      </EasterEggProvider>
    </BrowserRouter>
  </StrictMode>,
)