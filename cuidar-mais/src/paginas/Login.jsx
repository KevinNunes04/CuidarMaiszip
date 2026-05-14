import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import LayoutAutenticacao from '../layout/LayoutAutenticacao.jsx'
import Logo from '../componentes/Logo.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import Botao from '../componentes/Botao.jsx'

export default function Login({ auth }) {
  const navegar = useNavigate()
  const localizacao = useLocation()
  const [email, setEmail] = useState(localizacao.state?.email || 'demo@cuidarmais.com')
  const [senha, setSenha] = useState(localizacao.state?.email ? '' : '12345678')
  const [erro, setErro] = useState('')
  const [mensagem, setMensagem] = useState(localizacao.state?.mensagem || '')

  useEffect(() => {
    if (localizacao.state?.email) setEmail(localizacao.state.email)
    if (localizacao.state?.mensagem) setMensagem(localizacao.state.mensagem)
  }, [localizacao.state])

  function enviar(evento) {
    evento.preventDefault()
    setErro('')
    setMensagem('')
    const resposta = auth.entrar(email, senha)
    if (!resposta.sucesso) return setErro(resposta.erro)
    navegar('/')
  }

  return (
    <LayoutAutenticacao>
      <form className="cartao auth-card" onSubmit={enviar}>
        <Logo />
        <div className="espaco" />
        {mensagem ? <p className="aviso-sucesso-login">{mensagem}</p> : null}
        <CampoEntrada rotulo="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <CampoEntrada rotulo="Senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
        {erro ? <p className="erro-centro">{erro}</p> : null}
        <Link className="link-direita" to="/recuperar-senha">Esqueci minha senha</Link>
        <Botao tipo="submit">Entrar</Botao>
        <Link className="link-centro" to="/cadastro">Criar Conta</Link>
      </form>
    </LayoutAutenticacao>
  )
}
