import React from 'react'
import { Lead } from '../components/UI.jsx'
import glossario from '../data/glossario.js'

export default function Glossario() {
  return (
    <section>
      <h1>Palavras difíceis, explicadas sem enrolação</h1>
      <Lead>Essas são as palavras técnicas que aparecem nesse guia (e no dia a dia da loja). Sem jargão, prometido.</Lead>

      <div className="glossary-list">
        {Object.entries(glossario).map(([word, def]) => (
          <div className="glossary-item" key={word}>
            <strong>{word}</strong>
            <p>{def}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
