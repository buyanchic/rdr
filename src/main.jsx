import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, matchPath, NavLink, Route, Routes, useLocation } from 'react-router'
import { Journal } from './journal'
import { Train } from '../ex2/Train'
import { Flexbox } from '../ex3/Flexbox'
import { DomExercise } from '../ex4/DomExercise'
import { Puzzle } from '../ex5/Puzzle.jsx'
import './style.css'

const siteTitle = 'Дневник с Дикого Запада'
const tasks = [
  { path: '/ex1', title: 'Адаптивный сайт', Component: Journal },
  { path: '/ex2', title: 'CSS-рисунок', Component: Train },
  { path: '/ex3', title: 'Flexbox', Component: Flexbox },
  { path: '/ex4', title: 'DOM', Component: DomExercise },
  { path: '/ex5', title: 'Собрать лошадь', Component: Puzzle },
]

function Home() {
  return (
    <>
      <Journal />
      <section className="task-list" aria-labelledby="tasks-title">
        <h2 id="tasks-title">Учебные задания</h2>
        <ol>
          {tasks.map(({ path, title }) => <li key={path}><Link to={path}>{title}</Link></li>)}
        </ol>
      </section>
    </>
  )
}

function App() {
  const { pathname } = useLocation()
  const task = tasks.find(({ path }) => matchPath(path, pathname))

  useEffect(() => {
    document.title = task ? `${task.title} · ${siteTitle}` : siteTitle
    window.scrollTo(0, 0)
  }, [pathname, task])

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <NavLink className="brand" to="/" end>
            <span className="logo" aria-hidden="true" />
            Дневник с Дикого Запада
          </NavLink>
          <nav aria-label="Задания">
            {tasks.map(({ path, title }, index) => (
              <NavLink key={path} to={path} end>
                {index + 1}. {title}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          {tasks.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="wrap">Дневник с Дикого Запада · Учебный проект</div>
      </footer>
    </>
  )
}

createRoot(document.querySelector('#root')).render(
  <HashRouter>
    <App />
  </HashRouter>,
)
