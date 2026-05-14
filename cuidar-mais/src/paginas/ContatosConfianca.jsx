import { Pencil, Phone, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import Botao from '../componentes/Botao.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import Cartao from '../componentes/Cartao.jsx'
import { contatosIniciais } from '../dados/dadosContatos.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { useAlteracoesNaoSalvas } from '../gancho/useAlteracoesNaoSalvas.js'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

const contatoVazio = { nome: '', parentesco: '', telefone: '' }

function iniciaisDoNome(nome = '') {
  return nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join('')
    .toUpperCase()
}

export default function ContatosConfianca() {
  const [contatos, setContatos] = useArmazenamentoLocal('cuidarMaisContatos', contatosIniciais)
  const [mostrarForm, setMostrarForm] = useState(false)
  const [editandoId, setEditandoId] = useState(null)
  const [formulario, setFormulario] = useState(contatoVazio)

  const editando = Boolean(editandoId)
  const contatoOriginal = editandoId ? contatos.find((contato) => contato.id === editandoId) : null
  const formularioAlterado = mostrarForm && (editando
    ? Boolean(contatoOriginal && (formulario.nome !== contatoOriginal.nome || formulario.parentesco !== contatoOriginal.parentesco || formulario.telefone !== contatoOriginal.telefone))
    : Boolean(formulario.nome.trim() || formulario.parentesco.trim() || formulario.telefone.trim()))
  useAlteracoesNaoSalvas(formularioAlterado, 'Você começou a editar um contato. Deseja sair sem salvar?')

  function abrirNovo() {
    setFormulario(contatoVazio)
    setEditandoId(null)
    setMostrarForm(true)
  }

  function abrirEdicao(contato) {
    setFormulario({ nome: contato.nome, parentesco: contato.parentesco, telefone: contato.telefone })
    setEditandoId(contato.id)
    setMostrarForm(true)
  }

  function fecharFormulario() {
    if (formularioAlterado && !confirmarAcao('Descartar alterações do contato?')) return
    setFormulario(contatoVazio)
    setEditandoId(null)
    setMostrarForm(false)
  }

  function limparFormularioAposSalvar() {
    setFormulario(contatoVazio)
    setEditandoId(null)
    setMostrarForm(false)
  }

  function salvarContato(evento) {
    evento.preventDefault()
    const dados = {
      nome: formulario.nome.trim(),
      parentesco: formulario.parentesco.trim(),
      telefone: formulario.telefone.trim(),
    }

    if (!dados.nome || !dados.parentesco || !dados.telefone) {
      mostrarToast('Preencha nome, parentesco/função e telefone.', 'aviso')
      return
    }

    if (editando) {
      setContatos((lista) => lista.map((contato) => contato.id === editandoId ? { ...contato, ...dados } : contato))
      mostrarToast('Contato atualizado.')
    } else {
      setContatos((lista) => [...lista, { ...dados, id: String(Date.now()) }])
      mostrarToast('Contato adicionado.')
    }

    limparFormularioAposSalvar()
  }

  function apagarContato(id) {
    const podeApagar = confirmarAcao('Deseja apagar este contato de confiança?')
    if (!podeApagar) return
    setContatos((lista) => lista.filter((contato) => contato.id !== id))
    mostrarToast('Contato apagado.', 'aviso')
  }

  const mostrarBotaoFlutuante = !mostrarForm && contatos.length > 4

  return (
    <div className="pagina pagina-contatos-confianca pagina-com-fab">
      {contatos.length === 0 ? (
        <Cartao className="estado-vazio">
          <h3>Nenhum contato cadastrado</h3>
          <p>Adicione familiares ou responsáveis para emergências.</p>
        </Cartao>
      ) : null}

      {contatos.map((contato) => (
        <Cartao key={contato.id} className="cartao-contato-confianca">
          <div className="contato-confianca-linha">
            <div className="avatar-contato-circular">{iniciaisDoNome(contato.nome)}</div>
            <div className="conteudo-contato-confianca">
              <strong>{contato.nome}</strong>
              <span>{contato.parentesco}</span>
              <small>{contato.telefone}</small>
            </div>
            <div className="acoes-contato">
              <button className="botao-icone" aria-label={`Ligar para ${contato.nome}`} onClick={() => mostrarToast('Ligação simulada para contato de confiança.', 'aviso')}><Phone size={18} /></button>
              <button className="botao-icone" aria-label={`Editar ${contato.nome}`} onClick={() => abrirEdicao(contato)}><Pencil size={17} /></button>
              <button className="botao-icone botao-icone-perigo" aria-label={`Apagar ${contato.nome}`} onClick={() => apagarContato(contato.id)}><Trash2 size={17} /></button>
            </div>
          </div>
        </Cartao>
      ))}

      {mostrarForm ? (
        <form className="cartao formulario-contato-confianca" id="formulario-contato" onSubmit={salvarContato}>
          <div className="linha-entre">
            <h3>{editando ? 'Editar contato' : 'Adicionar contato'}</h3>
            <button type="button" className="botao-icone" aria-label="Fechar formulário" onClick={fecharFormulario}><X size={18} /></button>
          </div>
          <CampoEntrada rotulo="Nome" value={formulario.nome} onChange={(e) => setFormulario({ ...formulario, nome: e.target.value })} required />
          <CampoEntrada rotulo="Parentesco/Função" value={formulario.parentesco} onChange={(e) => setFormulario({ ...formulario, parentesco: e.target.value })} required />
          <CampoEntrada rotulo="Telefone" value={formulario.telefone} onChange={(e) => setFormulario({ ...formulario, telefone: e.target.value })} required />
          <div className="grade-dupla grade-contatos-formulario">
            <Botao tipo="submit" className="largura-total">{editando ? 'Salvar alterações' : 'Salvar contato'}</Botao>
            <Botao variante="claro" className="largura-total" onClick={fecharFormulario}>Cancelar</Botao>
          </div>
        </form>
      ) : (
        <Botao className="largura-total" onClick={abrirNovo}>+ Adicionar contato</Botao>
      )}
      {mostrarBotaoFlutuante ? <button type="button" className="botao-flutuante" aria-label="Adicionar contato" onClick={abrirNovo}>+</button> : null}
    </div>
  )
}
