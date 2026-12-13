import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/Title.css"
import "./styles/Main.css"
import "./styles/Cards.css"
import App from './components/App'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App></App>
  </StrictMode>
)
