import { Bell, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import Botao from '../componentes/Botao.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import CampoTexto from '../componentes/CampoTexto.jsx'
import Cartao from '../componentes/Cartao.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import { notificacoesIniciais } from '../dados/dadosNotificacoes.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { usePrivacidade } from '../gancho/usePrivacidade.js'
import { useAlteracoesNaoSalvas } from '../gancho/useAlteracoesNaoSalvas.js'
import { criarId } from '../utilidades/datas.js'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

export default function Notificacoes() {
  const [notificacoes, setNotificacoes] = useArmazenamentoLocal('cuidarMaisNotificacoes', notificacoesIniciais)
  const { privacidade } = usePrivacidade()
  const [filtro, setFiltro] = useState('todas')
  const [mostrarForm, setMostrarForm] = useState(false)
  const [nova, setNova] = useState({ tipo: 'Lembrete', titulo: '', descricao: '', data: '', horario: '' })
  const formularioAlterado = mostrarForm && Boolean(nova.titulo.trim() || nova.descricao.trim() || nova.data || nova.horario || nova.tipo !== 'Lembrete')
  useAlteracoesNaoSalvas(formularioAlterado, 'Você começou a criar uma notificação. Deseja sair sem salvar?')

  const filtradas = notificacoes.filter((item) => {
    if (filtro === 'lidas') return item.lida
    if (filtro === 'nao-lidas') return !item.lida
    return true
  })

  function alterar(campo, valor) {
    setNova((atual) => ({ ...atual, [campo]: valor }))
  }

  function alternarFormulario() {
    if (mostrarForm && formularioAlterado && !confirmarAcao('Descartar a notificação que ainda não foi salva?')) return
    setMostrarForm((valor) => !valor)
  }

  function adicionar(e) {
    e.preventDefault()
    if (!nova.titulo.trim()) {
      mostrarToast('Digite um título para a notificação.', 'aviso')
      return
    }
    const textoHorario = [nova.data, nova.horario].filter(Boolean).join(' · ') || 'Agora'
    setNotificacoes((lista) => [{ ...nova, id: criarId(), titulo: nova.titulo.trim(), descricao: nova.descricao.trim() || nova.tipo, horario: textoHorario, lida: false }, ...lista])
    setNova({ tipo: 'Lembrete', titulo: '', descricao: '', data: '', horario: '' })
    setMostrarForm(false)
    mostrarToast('Notificação adicionada.')
  }

  function alternarLida(id) {
    let mensagem = ''
    setNotificacoes((lista) => lista.map((item) => {
      if (item.id !== id) return item
      mensagem = item.lida ? 'Notificação marcada como não lida.' : 'Notificação marcada como lida.'
      return { ...item, lida: !item.lida }
    }))
    mostrarToast(mensagem || 'Notificação atualizada.')
  }

  function apagar(id) {
    if (!confirmarAcao('Deseja apagar esta notificação?')) return
    setNotificacoes((lista) => lista.filter((item) => item.id !== id))
    mostrarToast('Notificação apagada.', 'aviso')
  }

  function marcarTodasComoLidas() {
    setNotificacoes((lista) => lista.map((item) => ({ ...item, lida: true })))
    mostrarToast('Todas as notificações foram marcadas como lidas.')
  }

  return (
    <div className="pagina pagina-com-fab">
      <div className="linha-entre linha-topo-pagina">
        <div>
          <h3>Notificações</h3>
          <p>Crie lembretes e gerencie alertas do app.</p>
        </div>
        <button type="button" className="link-destaque botao-link-destaque" onClick={alternarFormulario}><Plus size={14} /> Nova</button>
      </div>

      <div className="abas">
        {[
          ['todas', 'Todas'],
          ['nao-lidas', 'Não lidas'],
          ['lidas', 'Lidas'],
        ].map(([valor, texto]) => <button key={valor} className={filtro === valor ? 'ativo' : ''} onClick={() => setFiltro(valor)}>{texto}</button>)}
      </div>

      {mostrarForm ? (
        <Cartao>
          <h3>Nova notificação</h3>
          <form className="formulario-evento" onSubmit={adicionar}>
            <label className="campo">
              <span>Tipo</span>
              <select value={nova.tipo} onChange={(e) => alterar('tipo', e.target.value)}>
                <option>Medicamento</option>
                <option>Consulta</option>
                <option>Exame</option>
                <option>Lembrete</option>
                <option>Mensagem</option>
              </select>
            </label>
            <CampoEntrada rotulo="Título" value={nova.titulo} onChange={(e) => alterar('titulo', e.target.value)} placeholder="Ex: Tomar Losartana" required />
            <CampoTexto rotulo="Descrição" value={nova.descricao} onChange={(e) => alterar('descricao', e.target.value)} placeholder="Detalhes do lembrete" />
            <div className="grade-dupla">
              <CampoEntrada rotulo="Data" type="date" value={nova.data} onChange={(e) => alterar('data', e.target.value)} />
              <CampoEntrada rotulo="Horário" type="time" value={nova.horario} onChange={(e) => alterar('horario', e.target.value)} />
            </div>
            <Botao tipo="submit" className="largura-total">Adicionar notificação</Botao>
          </form>
        </Cartao>
      ) : null}

      {!filtradas.length ? <Cartao><EstadoVazio titulo="Nada por aqui" texto="Não há notificações nesse filtro." /></Cartao> : null}

      {filtradas.map((item) => (
        <Cartao key={item.id} className={`${item.lida ? '' : 'nao-lida'} cartao-animado`}>
          <div className="item-lista">
            <Bell />
            <div>
              <strong>{item.titulo}</strong>
              <span>{privacidade.ocultarDetalhesNotificacoes ? 'Detalhes ocultos por privacidade.' : item.descricao}</span>
              <small>{item.tipo || 'Aviso'} · {item.horario}</small>
            </div>
          </div>
          <div className="acoes-card acoes-linha">
            <Botao variante={item.lida ? 'claro' : 'primario'} onClick={() => alternarLida(item.id)}>
              {item.lida ? 'Marcar como não lida' : 'Marcar como lida'}
            </Botao>
            <Botao variante="perigo" onClick={() => apagar(item.id)} aria-label="Apagar notificação"><Trash2 size={16} /> Apagar</Botao>
          </div>
        </Cartao>
      ))}

      <Botao className="largura-total" onClick={marcarTodasComoLidas}>Marcar todas como lidas</Botao>
      <button type="button" className="botao-flutuante" aria-label="Nova notificação" onClick={() => setMostrarForm(true)}><Plus size={22} /></button>
    </div>
  )
}
