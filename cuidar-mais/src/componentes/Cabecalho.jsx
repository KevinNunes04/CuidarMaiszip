import { Menu, ChevronLeft } from 'lucide-react'
import Logo from './Logo.jsx'

export default function Cabecalho({ usuario, titulo, voltar, abrirMenu }) {
  return (
    <header className="cabecalho">
      <div className="linha-cabecalho">
        <div className="linha-logo">
          {voltar ? <button className="botao-icone" onClick={voltar} aria-label="Voltar"><ChevronLeft size={20} /></button> : null}
          <Logo />
        </div>
        <button className="botao-menu" onClick={abrirMenu} aria-label="Abrir menu lateral">
          <Menu size={24} strokeWidth={3} />
        </button>
      </div>
      {titulo ? <h2 className="titulo-cabecalho">{titulo}</h2> : null}
    </header>
  )
}
