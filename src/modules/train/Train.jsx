import React from 'react'
import './train.css'

export function Train() {
  return <section className="exercise">
    <h1>Паровозик с вагоном</h1>
    <p>Задание 2 · Вариант 4</p>
    <div className="train-frame">
      <div className="train" role="img" aria-label="Паровоз">
        <div className="train-smoke" />
        <div className="train-chimney" />
        <div className="train-boiler" />
        <div className="train-cab" />
        <div className="train-wagon" />
        {[35, 75, 114, 153].map(left => <div key={left} className="train-wheel" style={{ left: `${left / 2}%` }} />)}
      </div>
    </div>
  </section>
}
