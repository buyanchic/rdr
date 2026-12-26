import React from 'react'
import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section>
      <h1>Страница не найдена</h1>
      <Link to="/">На главную</Link>
    </section>
  )
}
