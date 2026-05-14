import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Cabecalho from '../componentes/Cabecalho.jsx'
import NavegacaoInferior from '../componentes/NavegacaoInferior.jsx'
import MenuLateral from '../componentes/MenuLateral.jsx'
import ToastFeedback from '../componentes/ToastFeedback.jsx'
import { confirmarSaidaComAlteracoes, limparAlteracoesNaoSalvas } from '../utilidades/navegacaoSegura.js'

const rotasPrincipais = ['/', '/agenda', '/mensagens', '/perfil']

export default function LayoutAplicativo({ children, usuario, titulo }) {
  const [menuAberto, setMenuAberto] = useState(false)
  const localizacao = useLocation()
  const navegar = useNavigate()
  const mostrarVoltar = useMemo(() => !rotasPrincipais.includes(localizacao.pathname), [localizacao.pathname])

  function voltarTelaAnterior() {
    if (!confirmarSaidaComAlteracoes()) return
    limparAlteracoesNaoSalvas()

    if ((window.history.state?.idx || 0) > 0) {
      navegar(-1)
      return
    }

    navegar('/')
  }

  return (
    <main className="pagina-externa">
      <div className="moldura-app">
        <Cabecalho usuario={usuario} titulo={titulo} voltar={mostrarVoltar ? voltarTelaAnterior : null} abrirMenu={() => setMenuAberto(true)} />
        <div className="conteudo-app">
          <div key={localizacao.pathname} className="transicao-pagina">
            {children}
          </div>
        </div>
        <NavegacaoInferior />
      </div>
      <MenuLateral aberto={menuAberto} fechar={() => setMenuAberto(false)} />
      <ToastFeedback />
    </main>
  )
}
