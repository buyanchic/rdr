import React, { useEffect, useRef } from 'react'
import './latin-phrases.css'

const latin = ['Consuetudo est altera natura', 'Nota bene', 'Nulla calamitas sola', 'Per aspera ad astra']
const russian = ['Привычка - вторая натура', 'Заметьте хорошо!', 'Беда не приходит одна', 'Через тернии к звёздам']

function phraseElement(tag, text, lang) {
  const element = document.createElement(tag)
  element.textContent = `"${text}"`
  element.lang = lang
  return element
}

function tableRow(index) {
  const row = document.createElement('tr')
  row.append(phraseElement('td', latin[index], 'la'), phraseElement('td', russian[index], 'ru'))
  return row
}

function numberedParagraph(index, number) {
  console.log("sfgggsfs")
  const row = document.createElement('p')
  const label = document.createElement('u')
  label.textContent = `n=${number}`
  row.id = `phrase-${number}`
  row.append(label, ' ', phraseElement('i', latin[index], 'la'), ' ', phraseElement('span', russian[index], 'ru'))
  return row
}

function listItem(index) {
  const row = document.createElement('li')
  const translations = document.createElement('ul')
  translations.append(phraseElement('li', russian[index], 'ru'))
  row.append(phraseElement('span', latin[index], 'la'), translations)
  return row
}

const variants = [
  { number: 1, title: 'Таблица', createRow: tableRow },
  { number: 2, title: 'Нумерованные абзацы', createRow: numberedParagraph },
  { number: 3, title: 'Многоуровневый список', createRow: listItem },
]

function PhraseVariant({ number, title, createRow }) {
  const createRef = useRef(null)
  const recolorRef = useRef(null)
  const listRef = useRef(null)
  console.log("sfgggsfs")

  useEffect(() => {

    const create = createRef.current
    const recolor = recolorRef.current
    const list = listRef.current
    const unused = latin.map((_, index) => index)

    function addPhrase() {
      if (unused.length === 0) {
        window.alert('Фразы закончились')
        return
      }

      const position = Math.floor(Math.random() * unused.length)
      const [index] = unused.splice(position, 1)
      const row = createRow(index, list.children.length)
      row.className = list.children.length % 2 === 0 ? 'class2' : 'class1'
      list.append(row)
    }

    function highlightEvenRows() {
      list.querySelectorAll(':scope > :nth-child(even)').forEach(row => {
        row.classList.add('phrase-bold')
      })
    }

    create.addEventListener('click', addPhrase)
    recolor.addEventListener('click', highlightEvenRows)
    return () => {
      create.removeEventListener('click', addPhrase)
      recolor.removeEventListener('click', highlightEvenRows)
    }
  }, [createRow])

  return (
    <section className="exercise-box phrase-variant" aria-labelledby={`variant-${number}`}>
      <h2 id={`variant-${number}`}>{number}. {title}</h2>
      <div className="phrase-controls">
        <button className="button" type="button" ref={createRef}>Создать</button>
        <button className="button" type="button" ref={recolorRef}>Перекрасить</button>
      </div>
      {number === 1 && (
        <table className="phrase-table">
          <thead>
            <tr><th scope="col">Латинский язык</th><th scope="col">Русский язык</th></tr>
          </thead>
          <tbody ref={listRef} aria-live="polite" />
        </table>
      )}
      {number === 2 && <div id="rand" ref={listRef} aria-live="polite" />}
      {number === 3 && (
        <aside aria-label="Список высказываний" aria-live="polite">
          <ol className="phrase-list" ref={listRef} />
        </aside>
      )}
    </section>
  )
}

export function DomExercise() {
  return <section className="exercise">
    <h1>Латинские выражения</h1>
    <p>Задание 4 · DOM</p>
    {variants.map(variant => <PhraseVariant key={variant.number} {...variant} />)}
  </section>
}
