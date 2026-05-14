import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import LayoutAutenticacao from '../layout/LayoutAutenticacao.jsx'
import Logo from '../componentes/Logo.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import CampoTexto from '../componentes/CampoTexto.jsx'
import Botao from '../componentes/Botao.jsx'

const inicial = {
  nome: '',
  idade: '',
  email: '',
  telefone: '',
  cpf: '',
  convenio: '',
  endereco: '',
  condicoes: '',
  alergias: '',
  tipoSanguineo: '',
  senha: '',
  confirmarSenha: '',
}

export default function Cadastro({ auth }) {
  const navegar = useNavigate()
  const [dados, setDados] = useState(inicial)
  const [erro, setErro] = useState('')
  const [contaCriada, setContaCriada] = useState(null)
  const alterar = (campo, valor) => {
    setErro('')
    setDados((antigo) => ({ ...antigo, [campo]: valor }))
  }

  function enviar(evento) {
    evento.preventDefault()
    const email = dados.email.trim().toLowerCase()

    if (!dados.nome.trim() || !email || dados.senha.length < 8) {
      setErro('Preencha nome, e-mail e senha com 8 caracteres.')
      return
    }

    if (dados.senha !== dados.confirmarSenha) {
      setErro('As senhas não conferem.')
      return
    }

    const resposta = auth.cadastrar({
      ...dados,
      email,
      contatoEmergencia: '',
      idade: Number(dados.idade || 0),
    })

    if (!resposta.sucesso) {
      setErro(resposta.erro)
      return
    }

    setContaCriada({ email, senha: dados.senha, nome: dados.nome })
  }

  function acessarContaCriada() {
    if (!contaCriada) return
    const resposta = auth.entrar(contaCriada.email, contaCriada.senha)
    if (!resposta.sucesso) {
      setErro('Conta criada, mas não foi possível iniciar sessão automaticamente. Tente entrar pela tela de login.')
      return
    }
    navegar('/')
  }

  if (contaCriada) {
    return (
      <LayoutAutenticacao>
        <div className="cartao auth-card cadastro-sucesso-card">
          <Logo />
          <div className="icone-sucesso"><CheckCircle size={42} /></div>
          <h1>Conta criada com sucesso!</h1>
          <p className="subtexto">A conta de <strong>{contaCriada.nome}</strong> foi salva neste navegador.</p>
          <p className="subtexto">Agora você já pode acessar o aplicativo com:</p>
          <div className="caixa-credenciais-criadas">
            <span>E-mail</span>
            <strong>{contaCriada.email}</strong>
          </div>
          {erro ? <p className="erro-centro">{erro}</p> : null}
          <Botao onClick={acessarContaCriada}>Entrar com esta conta</Botao>
          <Botao variante="claro" onClick={() => navegar('/login', { state: { email: contaCriada.email, mensagem: 'Conta criada com sucesso. Digite sua senha para entrar.' } })}>Ir para login</Botao>
        </div>
      </LayoutAutenticacao>
    )
  }

  return (
    <LayoutAutenticacao>
      <form className="cartao auth-card" onSubmit={enviar}>
        <Logo />
        <h1>Criar Conta</h1>
        <p className="subtexto">Preencha os dados para simular uma nova conta.</p>
        <CampoEntrada rotulo="Nome completo" value={dados.nome} onChange={(e) => alterar('nome', e.target.value)} />
        <CampoEntrada rotulo="CPF" value={dados.cpf} onChange={(e) => alterar('cpf', e.target.value)} />
        <CampoEntrada rotulo="E-mail" type="email" value={dados.email} onChange={(e) => alterar('email', e.target.value)} />
        <CampoEntrada rotulo="Telefone" value={dados.telefone} onChange={(e) => alterar('telefone', e.target.value)} />
        <CampoEntrada rotulo="Idade" type="number" value={dados.idade} onChange={(e) => alterar('idade', e.target.value)} />
        <CampoEntrada rotulo="Convênio" value={dados.convenio} onChange={(e) => alterar('convenio', e.target.value)} />
        <CampoTexto rotulo="Condições de saúde" value={dados.condicoes} onChange={(e) => alterar('condicoes', e.target.value)} />
        <CampoEntrada rotulo="Alergias" value={dados.alergias} onChange={(e) => alterar('alergias', e.target.value)} />
        <CampoEntrada rotulo="Senha" type="password" value={dados.senha} onChange={(e) => alterar('senha', e.target.value)} />
        <CampoEntrada rotulo="Confirmar senha" type="password" value={dados.confirmarSenha} onChange={(e) => alterar('confirmarSenha', e.target.value)} />
        {erro ? <p className="erro-centro">{erro}</p> : null}
        <Botao tipo="submit">Avançar</Botao>
        <Link className="link-centro" to="/login">Já possui conta? Entrar</Link>
      </form>
    </LayoutAutenticacao>
  )
}
