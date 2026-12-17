import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import CV from './pages/CV'

const isCV = window.location.pathname === `${import.meta.env.BASE_URL}cv`

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isCV ? <CV /> : <App />}
  </StrictMode>,
)
