import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { AppRouter } from './router/AppRouter'
import './polygons.css'
import './style.css'

createRoot(document.querySelector('#root')).render(
  <HashRouter>
    <AppRouter />
  </HashRouter>,
)
