import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './fonts/fonts.css'
import '@fontsource/figtree/latin-400.css'
import '@fontsource/figtree/latin-500.css'
import '@fontsource/figtree/latin-600.css'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Em produção o HTML já vem pré-renderizado: o React só "hidrata" (liga os eventos).
// Em desenvolvimento (npm run dev) a div está vazia e a página é montada no navegador.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
