import { Accessibility, Bell, Globe, Lock, LogOut, Moon, Shield, User, Search, ClipboardCheck, History, Printer, Sparkles } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Cartao from '../componentes/Cartao.jsx'
import Botao from '../componentes/Botao.jsx'
import Alternador from '../componentes/Alternador.jsx'
import { useAcessibilidade } from '../gancho/useAcessibilidade.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

export default function Configuracoes({ sair }) {
  const navegar = useNavigate()
  const { acessibilidade, setAcessibilidade } = useAcessibilidade()
  const [idioma] = useArmazenamentoLocal('cuidarMaisIdioma', 'pt-BR')
  const detalheIdioma = 'Português'

  const itens = [
    { texto: 'Perfil', icone: User, caminho: '/perfil' },
    { texto: 'Notificações', icone: Bell, caminho: '/notificacoes' },
    { texto: 'Resumo de Hoje', icone: Bell, caminho: '/resumo-de-hoje' },
    { texto: 'Busca Global', icone: Search, caminho: '/busca' },
    { texto: 'Checklist do Dia', icone: ClipboardCheck, caminho: '/checklist-do-dia' },
    { texto: 'Linha do Tempo', icone: History, caminho: '/linha-do-tempo' },
    { texto: 'Resumo para Impressão', icone: Printer, caminho: '/resumo-paciente' },
    { texto: 'Tour de Demonstração', icone: Sparkles, caminho: '/tour' },
    { texto: 'Privacidade', icone: Shield, caminho: '/privacidade' },
    { texto: 'Acessibilidade', icone: Accessibility, caminho: '/acessibilidade' },
    { texto: 'Segurança', icone: Lock, caminho: '/seguranca' },
    { texto: 'Idioma', icone: Globe, caminho: '/idioma', detalhe: detalheIdioma },
  ]

  return (
    <div className="pagina pagina-configuracoes">
      <Cartao className="cartao-configuracoes">
        {itens.map(({ texto, icone: Icone, caminho, detalhe }) => (
          <Link key={texto} to={caminho || '#'} className="linha-config linha-config-menu"><Icone size={18}/><span>{texto}</span><small>{detalhe || '›'}</small></Link>
        ))}
        <div className="linha-config linha-config-melhorada linha-config-modo-escuro">
          <Moon size={18}/>
          <div>
            <span>Modo Escuro</span>
            <small>Alterna entre tema claro e tema escuro.</small>
          </div>
          <Alternador ativo={Boolean(acessibilidade.modoEscuro)} rotulo="Modo escuro" aoAlternar={(valor) => setAcessibilidade((a)=>({...a, modoEscuro: valor}))}/>
        </div>
      </Cartao>
      <Botao variante="perigo" className="largura-total" onClick={() => { if (!confirmarAcao('Deseja sair da conta?')) return; sair(); mostrarToast('Sessão encerrada.', 'aviso'); navegar('/login') }}><LogOut size={16}/> Sair da conta</Botao>
    </div>
  )
}
