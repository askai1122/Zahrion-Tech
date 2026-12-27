import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import AppRoot from './AppRoot'
import './index.css'

const container = document.getElementById('root')
const tree = <AppRoot router={BrowserRouter} />

// Production pages ship fully rendered HTML (see scripts/prerender-head.mjs): hydrate it.
// In `vite dev` the root is empty, so fall back to a normal client render.
if (container.hasChildNodes()) ReactDOM.hydrateRoot(container, tree)
else ReactDOM.createRoot(container).render(tree)
