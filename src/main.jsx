import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App'
import './index.css'

// Le thème (clair/sombre) est fourni par `App` : le mode se change à chaud
// depuis l'en-tête, sans recharger la page.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
