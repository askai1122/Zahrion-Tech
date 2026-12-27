import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import AppRoot from './AppRoot'

// Build-time renderer: returns the HTML that goes inside <div id="root"> for one URL.
// Used only by scripts/prerender-head.mjs (after `vite build --ssr`).
export function render(url) {
  return renderToString(<AppRoot router={StaticRouter} routerProps={{ location: url }} helmetContext={{}} />)
}
