import React from 'react'
import { useGlossary } from '../context/GlossaryContext.jsx'

export function Lead({ children }) {
  return <p className="lead">{children}</p>
}

export function TlDr({ children }) {
  return (
    <div className="tldr">
      <span className="tldr-tag">Resumindo rapidinho</span>
      <p>{children}</p>
    </div>
  )
}

export function Callout({ type = 'info', title, children }) {
  return (
    <div className={`callout callout--${type}`}>
      {title && <strong className="callout-title">{title}</strong>}
      <div>{children}</div>
    </div>
  )
}

export function Badge({ tone, children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>
}

export function SectionTitle({ badge, children }) {
  return (
    <h2 className="section-title">
      {badge}
      {children}
    </h2>
  )
}

export function Steps({ children }) {
  return <ol className="steps">{children}</ol>
}

export function Step({ children }) {
  return <li className="step">{children}</li>
}

export function Figure({ src, caption, onOpen }) {
  return (
    <figure className="figure">
      <div className="figure-img-wrap" onClick={() => onOpen(src)}>
        <img src={src} alt={caption} loading="lazy" />
        <span className="figure-zoom">clique para ampliar</span>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export function FlowDiagram({ items }) {
  return (
    <div className="flow">
      {items.map((it, i) => (
        <React.Fragment key={i}>
          <div className="flow-box">
            <span className="flow-num">{i + 1}</span>
            <strong>{it.title}</strong>
            <small>{it.subtitle}</small>
          </div>
          {i < items.length - 1 && <span className="flow-arrow">&gt;</span>}
        </React.Fragment>
      ))}
    </div>
  )
}

export function Cards({ children }) {
  return <div className="cards-grid">{children}</div>
}

export function Card({ tone, title, children }) {
  return (
    <div className={`card card--${tone}`}>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  )
}

export function GlossaryWord({ word, children }) {
  const { setActiveWord } = useGlossary()
  return (
    <button type="button" className="glossary-word" onClick={() => setActiveWord(word)}>
      {children || word}<span className="glossary-word-icon">?</span>
    </button>
  )
}
