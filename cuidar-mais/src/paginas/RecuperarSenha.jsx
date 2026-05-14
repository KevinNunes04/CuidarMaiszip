import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import LayoutAutenticacao from '../layout/LayoutAutenticacao.jsx'
import Logo from '../componentes/Logo.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import Botao from '../componentes/Botao.jsx'

function gerarCodigoRecuperacao() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

export default function RecuperarSenha({ auth }) {
  const navigate = useNavigate()
  const [etapa, setEtapa] = useState('email')
  const [email, setEmail] = useState('demo@cuidarmais.com')
  const [codigoDigitado, setCodigoDigitado] = useState('')
  const [codigoGerado, setCodigoGerado] = useState('')
  const [novaSenha, setNovaSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [erro, setErro] = useState('')

  function criarNovoCodigo() {
    const novoCodigo = gerarCodigoRecuperacao()
    setCodigoGerado(novoCodigo)
    setCodigoDigitado('')
    return novoCodigo
  }

  function enviarCodigo() {
    setErro('')
    if (!email.includes('@')) {
      setErro('Informe um e-mail válido.')
      return
    }

    const usuarioExiste = auth?.usuarios?.some((usuario) => usuario.email === email)
    if (!usuarioExiste) {
      setErro('E-mail não encontrado. Para testar, use demo@cuidarmais.com ou uma conta criada no cadastro.')
      return
    }

    criarNovoCodigo()
    setEtapa('codigo')
  }

  function reenviarCodigo() {
    criarNovoCodigo()
    setErro('Novo código gerado para esta demonstração.')
  }

  function validarCodigo() {
    setErro('')
    if (codigoDigitado.trim() !== codigoGerado) {
      setErro('Código inválido. Confira o código de demonstração exibido na tela.')
      return
    }
    setEtapa('novaSenha')
  }

  function salvarNovaSenha(evento) {
    evento.preventDefault()
    setErro('')

    if (novaSenha.length < 8) {
      setErro('A nova senha precisa ter no mínimo 8 caracteres.')
      return
    }

    if (novaSenha !== confirmarSenha) {
      setErro('As senhas não conferem.')
      return
    }

    const resultado = auth?.redefinirSenha?.(email, novaSenha)
    if (resultado && !resultado.sucesso) {
      setErro(resultado.erro || 'Não foi possível redefinir a senha.')
      return
    }

    setEtapa('sucesso')
  }

  return (
    <LayoutAutenticacao>
      <div className="cartao auth-card recuperar-senha-card">
        <Logo />

        {etapa === 'email' && <>
          <h1>Recuperar senha</h1>
          <p className="subtexto">Informe o e-mail cadastrado para receber um código de verificação.</p>
          <CampoEntrada rotulo="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {erro ? <p className="erro-centro">{erro}</p> : null}
          <Botao onClick={enviarCodigo}>Enviar código</Botao>
        </>}

        {etapa === 'codigo' && <>
          <h1>Código enviado!</h1>
          <p className="subtexto">Digite o código enviado para {email}.</p>
          <div className="codigo-demonstracao">
            <small>Código gerado nesta demonstração</small>
            <strong>{codigoGerado}</strong>
          </div>
          <CampoEntrada
            rotulo="Código de verificação"
            inputMode="numeric"
            maxLength="6"
            value={codigoDigitado}
            onChange={(e) => setCodigoDigitado(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="Digite os 6 números"
          />
          <div className="codigo-fake" aria-hidden="true">
            {(codigoGerado || '------').split('').map((numero, index) => <span key={`${numero}-${index}`}>{numero}</span>)}
          </div>
          {erro ? <p className={erro.includes('Novo código') ? 'sucesso erro-centro' : 'erro-centro'}>{erro}</p> : null}
          <Botao onClick={validarCodigo}>Continuar</Botao>
          <Botao variante="claro" onClick={reenviarCodigo}>Gerar outro código</Botao>
          <Botao variante="claro" onClick={() => setEtapa('email')}>Alterar e-mail</Botao>
        </>}

        {etapa === 'novaSenha' && <form className="formulario-nova-senha" onSubmit={salvarNovaSenha}>
          <h1>Criar nova senha</h1>
          <p className="subtexto">Escolha uma nova senha para acessar sua conta.</p>
          <CampoEntrada rotulo="Nova senha" type="password" value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} placeholder="Mínimo de 8 caracteres" />
          <CampoEntrada rotulo="Confirmar nova senha" type="password" value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)} placeholder="Digite novamente" />
          {erro ? <p className="erro-centro">{erro}</p> : null}
          <Botao tipo="submit">Salvar nova senha</Botao>
        </form>}

        {etapa === 'sucesso' && <>
          <div className="icone-sucesso">✓</div>
          <h1>Senha criada com sucesso!</h1>
          <p className="subtexto">Sua nova senha foi salva. Agora você pode entrar normalmente com o e-mail informado.</p>
          <Botao onClick={() => navigate('/')}>Entrar na conta</Botao>
        </>}

        <Link className="link-centro" to="/login">Voltar ao login</Link>
      </div>
    </LayoutAutenticacao>
  )
}
