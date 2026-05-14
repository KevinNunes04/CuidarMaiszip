import { useRef, useState } from 'react'
import Botao from '../componentes/Botao.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import CampoTexto from '../componentes/CampoTexto.jsx'
import Cartao from '../componentes/Cartao.jsx'
import AvatarUsuario from '../componentes/AvatarUsuario.jsx'
import { useAlteracoesNaoSalvas } from '../gancho/useAlteracoesNaoSalvas.js'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

export default function Perfil({ auth }) {
  const [editando, setEditando] = useState(false)
  const [dados, setDados] = useState(auth.sessao)
  const inputFoto = useRef(null)
  const alterar = (campo, valor) => setDados((antigo) => ({ ...antigo, [campo]: valor }))
  const dadosAlterados = editando && JSON.stringify(dados) !== JSON.stringify(auth.sessao)
  useAlteracoesNaoSalvas(dadosAlterados, 'Você tem alterações no perfil que ainda não foram salvas. Deseja sair mesmo assim?')

  function salvar() {
    auth.atualizarUsuario(dados)
    setEditando(false)
    mostrarToast('Perfil atualizado com sucesso.')
  }

  function selecionarFoto(evento) {
    const arquivo = evento.target.files?.[0]
    if (!arquivo) return
    if (!arquivo.type.startsWith('image/')) {
      alert('Selecione uma imagem válida.')
      return
    }
    const leitor = new FileReader()
    leitor.onload = () => alterar('fotoPerfil', leitor.result)
    leitor.readAsDataURL(arquivo)
  }

  function removerFoto() {
    alterar('fotoPerfil', '')
  }

  function cancelarEdicao() {
    if (dadosAlterados && !confirmarAcao('Descartar alterações do perfil?')) return
    setDados(auth.sessao)
    setEditando(false)
  }

  if (editando) return (
    <div className="pagina pagina-editar-perfil">
      <Cartao className="cartao-editar-foto">
        <div className="perfil-foto-edicao">
          <AvatarUsuario usuario={dados} tamanho="gigante" />
          <input ref={inputFoto} type="file" accept="image/*" onChange={selecionarFoto} hidden />
          <div className="acoes-foto-perfil">
            <Botao onClick={() => inputFoto.current?.click()} className="largura-total">Alterar foto</Botao>
            {dados.fotoPerfil ? <Botao variante="perigo" onClick={removerFoto} className="largura-total">Remover foto</Botao> : null}
          </div>
        </div>
      </Cartao>

      <Cartao className="cartao-formulario-perfil">
        <h3>Dados pessoais</h3>
        <div className="grade-campos-perfil">
          <CampoEntrada rotulo="Nome" value={dados.nome} onChange={(e) => alterar('nome', e.target.value)} />
          <CampoEntrada rotulo="Idade" value={dados.idade} onChange={(e) => alterar('idade', e.target.value)} />
          <CampoEntrada rotulo="Telefone" value={dados.telefone} onChange={(e) => alterar('telefone', e.target.value)} />
          <CampoEntrada rotulo="Convênio" value={dados.convenio} onChange={(e) => alterar('convenio', e.target.value)} />
        </div>
      </Cartao>

      <Cartao className="cartao-formulario-perfil">
        <h3>Dados de saúde</h3>
        <div className="grade-campos-perfil">
          <CampoTexto rotulo="Condições de saúde" value={dados.condicoes} onChange={(e) => alterar('condicoes', e.target.value)} />
          <CampoEntrada rotulo="Alergias" value={dados.alergias} onChange={(e) => alterar('alergias', e.target.value)} />
        </div>
      </Cartao>

      <Cartao className="acoes-editar-perfil">
        <Botao onClick={salvar} className="largura-total">Salvar perfil</Botao>
        <Botao variante="claro" onClick={cancelarEdicao} className="largura-total">Cancelar</Botao>
      </Cartao>
    </div>
  )

  return (
    <div className="pagina">
      <Cartao className="perfil-card">
        <AvatarUsuario usuario={auth.sessao} tamanho="gigante" />
        <h2>{auth.sessao.nome}</h2>
        <p>{auth.sessao.idade} anos</p>
        <dl className="lista-detalhes">
          <dt>E-mail</dt><dd className="dado-sensivel">{auth.sessao.email}</dd>
          <dt>Telefone</dt><dd className="dado-sensivel">{auth.sessao.telefone}</dd>
          <dt>CPF</dt><dd className="dado-sensivel">{auth.sessao.cpf}</dd>
          <dt>Convênio</dt><dd className="dado-sensivel">{auth.sessao.convenio}</dd>
          <dt>Saúde</dt><dd className="dado-sensivel">{auth.sessao.condicoes}</dd>
          <dt>Alergias</dt><dd className="dado-sensivel">{auth.sessao.alergias}</dd>
        </dl>
        <Botao onClick={() => { setDados(auth.sessao); setEditando(true) }} className="largura-total">Editar perfil e foto</Botao>
      </Cartao>
    </div>
  )
}
