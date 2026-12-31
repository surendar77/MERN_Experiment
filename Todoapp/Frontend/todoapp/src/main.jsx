import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App_exp from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <App_exp />
     </BrowserRouter>

  </StrictMode>,
)
