import { createRoot, hydrateRoot } from 'react-dom/client'
import App, { pageFromPath } from './App.jsx'
import '../style.css'
import '../detail-pages.css'

const root = document.getElementById('root')
const app = <App page={pageFromPath(window.location.pathname)} />

if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
