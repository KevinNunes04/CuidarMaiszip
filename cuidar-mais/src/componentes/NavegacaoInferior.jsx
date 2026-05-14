import { CalendarDays, Home, MessageSquare, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const itens = [
  { caminho: '/', texto: 'Início', Icone: Home },
  { caminho: '/agenda', texto: 'Agenda', Icone: CalendarDays },
  { caminho: '/mensagens', texto: 'Mensagens', Icone: MessageSquare },
  { caminho: '/perfil', texto: 'Perfil', Icone: User },
]

export default function NavegacaoInferior() {
  return (
    <nav className="navegacao-inferior">
      {itens.map(({ caminho, texto, Icone }) => (
        <NavLink key={caminho} to={caminho} className={({ isActive }) => `item-nav ${isActive ? 'ativo' : ''}`}>
          <Icone size={18} />
          <span>{texto}</span>
        </NavLink>
      ))}
    </nav>
  )
}
