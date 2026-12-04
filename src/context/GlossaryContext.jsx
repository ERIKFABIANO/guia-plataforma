import React, { createContext, useContext, useState } from 'react'
import glossario from '../data/glossario.js'

const GlossaryContext = createContext(null)

export function GlossaryProvider({ children }) {
  const [activeWord, setActiveWord] = useState(null)
  return (
    <GlossaryContext.Provider value={{ activeWord, setActiveWord }}>
      {children}
      {activeWord && (
        <div className="glossary-popover-backdrop" onClick={() => setActiveWord(null)}>
          <div className="glossary-popover" onClick={(e) => e.stopPropagation()}>
            <strong>{activeWord}</strong>
            <p>{glossario[activeWord] || 'Sem explicação cadastrada ainda.'}</p>
            <button onClick={() => setActiveWord(null)}>Entendi</button>
          </div>
        </div>
      )}
    </GlossaryContext.Provider>
  )
}

export function useGlossary() {
  return useContext(GlossaryContext)
}
