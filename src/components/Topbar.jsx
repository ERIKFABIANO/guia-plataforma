import React from 'react'

export default function Topbar({ open, setOpen }) {
  return (
    <header className="topbar">
      <button className="topbar-toggle" onClick={() => setOpen(!open)} aria-label="Mostrar ou esconder o menu">
        {open ? 'Esconder menu' : 'Mostrar menu'}
      </button>
      <span className="topbar-title">Guia da Loja — Cicatribio</span>
    </header>
  )
}
