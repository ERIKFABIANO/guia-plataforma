import React, { useState } from 'react'
import { GlossaryProvider } from './context/GlossaryContext.jsx'
import Topbar from './components/Topbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Lightbox from './components/Lightbox.jsx'
import Inicio from './pages/Inicio.jsx'
import Pedidos from './pages/Pedidos.jsx'
import NotaFiscal from './pages/NotaFiscal.jsx'
import Cupons from './pages/Cupons.jsx'
import Afiliados from './pages/Afiliados.jsx'
import EditorTema from './pages/EditorTema.jsx'
import CopiaTema from './pages/CopiaTema.jsx'
import Metacampos from './pages/Metacampos.jsx'
import MenuSite from './pages/MenuSite.jsx'
import Acessos from './pages/Acessos.jsx'
import Glossario from './pages/Glossario.jsx'

const PAGES = {
  inicio: Inicio,
  pedidos: Pedidos,
  'nota-fiscal': NotaFiscal,
  cupons: Cupons,
  afiliados: Afiliados,
  'editor-tema': EditorTema,
  'copia-tema': CopiaTema,
  metacampos: Metacampos,
  'menu-site': MenuSite,
  acessos: Acessos,
  glossario: Glossario,
}

const isSmallScreen = () => typeof window !== 'undefined' && window.innerWidth <= 860

export default function App() {
  const [page, setPage] = useState('inicio')
  const [open, setOpen] = useState(() => !isSmallScreen())
  const [lightboxSrc, setLightboxSrc] = useState(null)

  const Page = PAGES[page] || Inicio

  return (
    <GlossaryProvider>
      <div className="shell">
        <Topbar open={open} setOpen={setOpen} />
        <div className="body">
          <Sidebar
            page={page}
            setPage={setPage}
            open={open}
            setOpen={setOpen}
            closeOnNavigate={isSmallScreen()}
          />
          <main className="content">
            <Page openLightbox={setLightboxSrc} goTo={setPage} />
          </main>
        </div>
      </div>
      <Lightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />
    </GlossaryProvider>
  )
}
