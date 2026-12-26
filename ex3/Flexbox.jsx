import React from 'react'
import micahBefore from './micah-before.webp'
import micahWounded from './micah-wounded.webp'
import './flexbox.css'

export function Flexbox() {
  return <section className="exercise">
    <h1>Джон против Мики Белла</h1>
    <p>Задание 3 · Вариант 2</p>
    <p id="duel-help">Наведите курсор, затем нажмите и удерживайте кнопку, чтобы увидеть выстрел. Отпустите кнопку, чтобы повторить.</p>
    <button className="route-card" type="button" aria-label="Выстрел в сцене дуэли" aria-describedby="duel-help">
      <span className="route-caption" aria-hidden="true">
        <span className="route-message ready">Эпилог · Гора Хаген</span>
        <span className="route-message attention">Внимание . . .</span>
        <span className="route-message fire">Огонь!!!</span>
      </span>
      <span className="route-stage" aria-hidden="true">
        <span className="route-scene">
          <span className="route-icon" />
          <span className="route-flash" />
        </span>
        <span className="route-dot" />
        <span className="duel-frames">
          <img className="duel-before" src={micahBefore} alt="" />
          <img className="duel-wounded" src={micahWounded} alt="" />
        </span>
      </span>
    </button>
    <p>Кадры из миссии American Venom в Red Dead Redemption 2.</p>
  </section>
}
