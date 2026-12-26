import React, {useEffect, useRef} from 'react'
import {mountPuzzle} from './mountPuzzle.js'
import './puzzle.css'

export function Puzzle() {
    const section = useRef(null)

    useEffect(() => mountPuzzle(section.current), [])

    return (
        <section className="exercise" ref={section}>
            <h1>Белая лошадь у озера Изабелла</h1>
            <p>Задание 5 · Вариант 2</p>
            <p id="puzzle-help">Нажмите на деталь, чтобы повернуть её. Поднесите детали друг к другу, как на образце:
                они соединятся, и их можно будет двигать вместе. С клавиатуры используйте стрелки и Enter.</p>
            <div className="puzzle-layout">
                <div className="puzzle-board" role="group" aria-label="Поле сборки" aria-describedby="puzzle-help"/>
                <figure className="puzzle-preview">
                    <figcaption>Готовая фигурка</figcaption>
                    <div className="puzzle-example" role="img" aria-label="Собранная фигурка белой арабской лошади"/>
                </figure>
            </div>
            <p id="puzzle-status" role="status"/>
            <button className="button" id="puzzle-reset" type="button">Перемешать</button>
        </section>
    )
}
