import React, { useEffect } from 'react'
import { matchPath, NavLink, Outlet, useLocation } from 'react-router'
import { siteTitle, tasks } from '../siteNavigation'

export function AppLayout() {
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
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap">Дневник с Дикого Запада · Учебный проект</div>
      </footer>
    </>
  )
}
