import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async';
import Paigination from './Components/Common/Paigination.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <HelmetProvider>
      <Paigination>
        <App />
      </Paigination>
    </HelmetProvider>
  </BrowserRouter>
)
