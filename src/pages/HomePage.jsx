import React from 'react'
import { Link } from 'react-router'
import { Journal } from '../modules/journal/Journal'
import { tasks } from '../siteNavigation'

export function HomePage() {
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
