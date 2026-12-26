import React from 'react'
import micahBefore from './micah-before.webp'
import micahWounded from './micah-wounded.webp'
import './flexbox.css'

export function Flexbox() {
  return <section className="exercise">
    <h1>Джон против Мики Белла</h1>
    <p>Задание 3 · Вариант 2</p>
    <p id="duel-help">Наведите курсор, затем нажмите и удерживайте кнопку, чтобы увидеть выстрел. Отпустите кнопку, чтобы повторить.</p>
    <button
      className="exercise-box duel-card"
      type="button"
      aria-label="Выстрел в сцене дуэли"
      aria-describedby="duel-help"
    >
      <span className="duel-caption" aria-hidden="true">
        <span className="duel-attention">Внимание . . .</span>
        <span className="duel-fire">Огонь!!!</span>
      </span>
      <span className="duel-stage" aria-hidden="true">
        <span className="duel-shot">
          <span className="duel-pistol" />
          <span className="duel-flash" />
          <span className="duel-projectile" />
        </span>
        <span className="duel-frames">
          <img src={micahBefore} alt="" />
          <img className="duel-wounded" src={micahWounded} alt="" />
        </span>
      </span>
    </button>
  </section>
}
