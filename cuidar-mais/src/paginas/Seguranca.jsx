import { Mail, Lock, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import Cartao from '../componentes/Cartao.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import Botao from '../componentes/Botao.jsx'
import { mostrarToast } from '../utilidades/toast.js'

export default function Seguranca({ auth }) {
  const usuario = auth.sessao || {}
  const [senhaAtual, setSenhaAtual] = useState('')
  const [novaSenha, setNovaSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [emailRecuperacao, setEmailRecuperacao] = useState(usuario.emailRecuperacao || '')

  function salvarEmailRecuperacao(evento) {
    evento.preventDefault()
    const email = emailRecuperacao.trim().toLowerCase()
    auth.atualizarUsuario({ emailRecuperacao: email })
    mostrarToast(email ? 'E-mail de recuperação salvo.' : 'E-mail de recuperação removido.')
  }

  function alterarSenha(evento) {
    evento.preventDefault()
    if ((usuario.senha || '') !== senhaAtual) {
      mostrarToast('A senha atual não confere.', 'erro')
      return
    }
    if (novaSenha.length < 8) {
      mostrarToast('A nova senha precisa ter pelo menos 8 caracteres.', 'aviso')
      return
    }
    if (novaSenha !== confirmarSenha) {
      mostrarToast('A confirmação da nova senha não confere.', 'aviso')
      return
    }
    auth.atualizarUsuario({ senha: novaSenha })
    setSenhaAtual('')
    setNovaSenha('')
    setConfirmarSenha('')
    mostrarToast('Senha atualizada com sucesso.')
  }

  return (
    <div className="pagina pagina-seguranca">
      <Cartao>
        <h3>Alterar senha</h3>
        <form className="formulario-grade" onSubmit={alterarSenha}>
          <CampoEntrada rotulo="Senha atual" tipo="password" value={senhaAtual} onChange={(e) => setSenhaAtual(e.target.value)} required />
          <CampoEntrada rotulo="Nova senha" tipo="password" value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} required />
          <CampoEntrada rotulo="Confirmar nova senha" tipo="password" value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} required />
          <Botao tipo="submit" className="largura-total"><Lock size={16} /> Atualizar senha</Botao>
        </form>
      </Cartao>

      <Cartao>
        <h3>E-mail de recuperação</h3>
        <form className="formulario-grade" onSubmit={salvarEmailRecuperacao}>
          <CampoEntrada rotulo="E-mail principal" tipo="email" value={usuario.email || ''} disabled />
          <CampoEntrada rotulo="E-mail de recuperação (opcional)" tipo="email" placeholder="exemplo@email.com" value={emailRecuperacao} onChange={(e) => setEmailRecuperacao(e.target.value)} />
          <Botao tipo="submit" className="largura-total"><Mail size={16} /> Salvar e-mail de recuperação</Botao>
        </form>
      </Cartao>

      <Cartao>
        <div className="item-lista">
          <ShieldCheck size={18} />
          <div>
            <strong>Resumo de segurança</strong>
            <span>Sua senha e opções de recuperação estão em dia.</span>
            <small>{usuario.emailRecuperacao ? `E-mail de recuperação: ${usuario.emailRecuperacao}` : 'Nenhum e-mail de recuperação cadastrado.'}</small>
          </div>
        </div>
      </Cartao>
    </div>
  )
}
