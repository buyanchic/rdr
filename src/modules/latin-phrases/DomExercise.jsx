import React, { useRef } from 'react'
import './latin-phrases.css'

const phrases = [
  ['Consuetudo est altera natura', 'Привычка - вторая натура'],
  ['Nota bene', 'Заметьте хорошо!'],
  ['Nulla calamitas sola', 'Беда не приходит одна'],
  ['Per aspera ad astra', 'Через тернии к звёздам'],
]

function phraseElement(tag, text, lang) {
  const element = document.createElement(tag)
  element.textContent = `"${text}"`
  element.lang = lang
  return element
}

function tableRow([latin, russian]) {
  const row = document.createElement('tr')
  row.append(phraseElement('td', latin, 'la'), phraseElement('td', russian, 'ru'))
  return row
}

function numberedParagraph([latin, russian], number) {
  const row = document.createElement('p')
  const label = document.createElement('u')
  label.textContent = `n=${number}`
  row.id = `phrase-${number}`
  row.append(label, ' ', phraseElement('i', latin, 'la'), ' ', phraseElement('span', russian, 'ru'))
  return row
}

function listItem([latin, russian]) {
  const row = document.createElement('li')
  const translations = document.createElement('ul')
  translations.append(phraseElement('li', russian, 'ru'))
  row.append(phraseElement('span', latin, 'la'), translations)
  return row
}

const variants = [
  { number: 1, title: 'Таблица', createRow: tableRow },
  { number: 2, title: 'Нумерованные абзацы', createRow: numberedParagraph },
  { number: 3, title: 'Многоуровневый список', createRow: listItem },
]

function PhraseVariant({ number, title, createRow }) {
  const listRef = useRef(null)
  const unusedPhrases = useRef([...phrases])

  function addPhrase() {
    const unused = unusedPhrases.current
    if (unused.length === 0) {
      window.alert('Фразы закончились')
      return
    }

    const position = Math.floor(Math.random() * unused.length)
    const [phrase] = unused.splice(position, 1)
    const list = listRef.current
    const count = list.children.length
    const row = createRow(phrase, count)
    row.className = count % 2 === 0 ? 'class2' : 'class1'
    list.append(row)
  }

  function highlightEvenRows() {
    listRef.current.querySelectorAll(':scope > :nth-child(even)').forEach(row => {
      row.classList.add('phrase-bold')
    })
  }

  return (
    <section className="exercise-box phrase-variant" aria-labelledby={`variant-${number}`}>
      <h2 id={`variant-${number}`}>{number}. {title}</h2>
      <div className="phrase-controls">
        <button className="button" type="button" onClick={addPhrase}>Создать</button>
        <button className="button" type="button" onClick={highlightEvenRows}>Перекрасить</button>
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
