// Entrada usada só no build: gera o HTML estático da página (pré-renderização).
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { business, maps, seo } from './data/site.js'

export function render() {
  return renderToString(<App />)
}
