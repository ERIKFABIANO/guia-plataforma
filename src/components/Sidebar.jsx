import React from 'react'

const NAV = [
  {
    label: 'Comece aqui',
    items: [{ id: 'inicio', label: 'Bem-vindo(a)' }],
  },
  {
    label: 'O dia a dia',
    items: [
      { id: 'pedidos', label: 'Pedidos e vendas' },
      { id: 'nota-fiscal', label: 'Nota fiscal' },
      { id: 'cupons', label: 'Cupons de desconto' },
      { id: 'afiliados', label: 'Afiliados' },
    ],
  },
  {
    label: 'Editando o site',
    items: [
      { id: 'copia-tema', label: 'Sempre faça uma cópia primeiro' },
      { id: 'editor-tema', label: 'Seções, blocos, banners e textos' },
      { id: 'metacampos', label: 'Metacampos' },
      { id: 'menu-site', label: 'Menu do site' },
    ],
  },
  {
    label: 'Pra consultar',
    items: [
      { id: 'acessos', label: 'Onde entrar em cada coisa' },
      { id: 'glossario', label: 'Palavras difíceis' },
    ],
  },
]

export default function Sidebar({ page, setPage, open, setOpen, closeOnNavigate }) {
  return (
    <nav className={`sidebar ${open ? 'sidebar--open' : 'sidebar--closed'}`}>
      <div className="sidebar-inner">
        <div className="brand">
          <div className="brand-logo">CB</div>
          <div>
            <div className="brand-title">Guia da Loja</div>
            <div className="brand-sub">Cicatribio, sem mistério</div>
          </div>
        </div>
        {NAV.map((group) => (
          <div key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map((it) => (
              <button
                key={it.id}
                className={`nav-link ${page === it.id ? 'nav-link--active' : ''}`}
                onClick={() => {
                  setPage(it.id)
                  if (closeOnNavigate) setOpen(false)
                }}
              >
                {it.label}
              </button>
            ))}
          </div>
        ))}
        <div className="sidebar-footer">
          Feito pelo time da Istória<br />para o time da Cicatribio.
        </div>
      </div>
    </nav>
  )
}
