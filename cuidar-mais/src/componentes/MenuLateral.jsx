import { Accessibility, Bell, CalendarDays, CreditCard, FileText, HeartPulse, Home, LifeBuoy, Pill, Settings, Shield, ShieldAlert, Users, X, Search, ClipboardCheck, History, Printer, Sparkles, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'

const grupos = [
  {
    titulo: 'Hoje',
    links: [
      { caminho: '/', texto: 'Tela inicial', Icone: Home },
      { caminho: '/resumo-de-hoje', texto: 'Resumo de Hoje', Icone: CalendarDays },
      { caminho: '/busca', texto: 'Busca Global', Icone: Search },
      { caminho: '/notificacoes', texto: 'Notificações', Icone: Bell },
    ],
  },
  {
    titulo: 'Cuidados',
    links: [
      { caminho: '/medicamentos', texto: 'Medicamentos', Icone: Pill },
      { caminho: '/checklist-do-dia', texto: 'Checklist do Dia', Icone: ClipboardCheck },
      { caminho: '/historico-saude', texto: 'Histórico de Saúde', Icone: HeartPulse },
      { caminho: '/linha-do-tempo', texto: 'Linha do Tempo', Icone: History },
    ],
  },
  {
    titulo: 'Agenda e arquivos',
    links: [
      { caminho: '/agenda', texto: 'Calendário', Icone: CalendarDays },
      { caminho: '/exames', texto: 'Exames', Icone: FileText },
      { caminho: '/documentos', texto: 'Documentos', Icone: FileText },
      { caminho: '/pagamentos', texto: 'Pagamentos', Icone: CreditCard },
    ],
  },
  {
    titulo: 'Ajuda e segurança',
    links: [
      { caminho: '/emergencia', texto: 'Emergência', Icone: ShieldAlert },
      { caminho: '/contatos-de-confianca', texto: 'Contatos de Confiança', Icone: Users },
      { caminho: '/suporte', texto: 'Suporte', Icone: LifeBuoy },
      { caminho: '/resumo-paciente', texto: 'Resumo para Impressão', Icone: Printer },
    ],
  },
  {
    titulo: 'Sistema',
    links: [
      { caminho: '/configuracoes', texto: 'Configurações', Icone: Settings },
      { caminho: '/privacidade', texto: 'Privacidade', Icone: Shield },
      { caminho: '/seguranca', texto: 'Segurança', Icone: Lock },
      { caminho: '/acessibilidade', texto: 'Acessibilidade', Icone: Accessibility },
      { caminho: '/tour', texto: 'Tour de Demonstração', Icone: Sparkles },
    ],
  },
]

export default function MenuLateral({ aberto, fechar }) {
  const [renderizar, setRenderizar] = useState(aberto)
  const [fechando, setFechando] = useState(false)

  useEffect(() => {
    let temporizador

    if (aberto) {
      setRenderizar(true)
      setFechando(false)
    } else if (renderizar) {
      setFechando(true)
      temporizador = setTimeout(() => {
        setRenderizar(false)
        setFechando(false)
      }, 260)
    }

    return () => clearTimeout(temporizador)
  }, [aberto, renderizar])

  if (!renderizar) return null

  let ordem = 0

  return (
    <div className={`fundo-menu ${fechando ? 'saindo' : 'entrando'}`} onClick={fechar}>
      <aside className={`menu-lateral ${fechando ? 'saindo' : 'entrando'}`} onClick={(evento) => evento.stopPropagation()}>
        <div className="linha-cabecalho">
          <Logo />
          <button className="botao-icone" onClick={fechar} aria-label="Fechar menu"><X size={18} /></button>
        </div>
        <div className="lista-menu lista-menu-agrupada">
          {grupos.map((grupo) => (
            <section className="grupo-menu" key={grupo.titulo}>
              <p>{grupo.titulo}</p>
              {grupo.links.map(({ caminho, texto, Icone }) => {
                ordem += 1
                return (
                  <Link key={caminho} to={caminho} onClick={fechar} className="link-menu" style={{ '--ordem-link': ordem }}>
                    <span>{texto}</span>
                    <Icone size={18} />
                  </Link>
                )
              })}
            </section>
          ))}
        </div>
      </aside>
    </div>
  )
}
