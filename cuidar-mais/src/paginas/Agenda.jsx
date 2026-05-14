import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import Cartao from '../componentes/Cartao.jsx'
import Botao from '../componentes/Botao.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import CampoTexto from '../componentes/CampoTexto.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import { consultasIniciais } from '../dados/dadosConsultas.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { useAlteracoesNaoSalvas } from '../gancho/useAlteracoesNaoSalvas.js'
import { criarId, formatarDataCompleta, paraDataISO } from '../utilidades/datas.js'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

const nomesMeses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']
const diasSemana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

function hojeReal() {
  return new Date()
}

export default function Agenda() {
  const hoje = hojeReal()
  const [mesAtual, setMesAtual] = useState(() => hojeReal().getMonth())
  const [anoAtual, setAnoAtual] = useState(() => hojeReal().getFullYear())
  const [diaSelecionado, setDiaSelecionado] = useState(() => hojeReal().getDate())
  const [eventos, setEventos] = useArmazenamentoLocal('cuidarMaisEventosAgenda', [])
  const [consultas, setConsultas] = useArmazenamentoLocal('cuidarMaisConsultas', consultasIniciais)
  const [formulario, setFormulario] = useState({ titulo: '', horario: '', local: '', observacoes: '' })
  const [mensagem, setMensagem] = useState('')
  const formularioAlterado = Boolean(formulario.titulo.trim() || formulario.horario || formulario.local.trim() || formulario.observacoes.trim())
  useAlteracoesNaoSalvas(formularioAlterado, 'Você começou a gravar um evento. Deseja sair sem salvar?')

  const totalDias = new Date(anoAtual, mesAtual + 1, 0).getDate()
  const primeiroDiaSemana = new Date(anoAtual, mesAtual, 1).getDay()
  const dataSelecionadaISO = paraDataISO(anoAtual, mesAtual, diaSelecionado)
  const dataHojeISO = paraDataISO(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())
  const estaNoHoje = dataSelecionadaISO === dataHojeISO

  const consultasDoDia = useMemo(() => consultas.filter((consulta) => consulta.data === dataSelecionadaISO), [consultas, dataSelecionadaISO])
  const eventosDoDia = useMemo(() => eventos.filter((evento) => evento.data === dataSelecionadaISO).sort((a, b) => a.horario.localeCompare(b.horario)), [eventos, dataSelecionadaISO])

  const datasComItens = useMemo(() => new Set([...consultas.map((consulta) => consulta.data), ...eventos.map((evento) => evento.data)]), [consultas, eventos])

  function mudarMes(direcao) {
    const proximaData = new Date(anoAtual, mesAtual + direcao, 1)
    const novoAno = proximaData.getFullYear()
    const novoMes = proximaData.getMonth()
    const ultimoDiaNovoMes = new Date(novoAno, novoMes + 1, 0).getDate()
    setAnoAtual(novoAno)
    setMesAtual(novoMes)
    setDiaSelecionado((dia) => Math.min(dia, ultimoDiaNovoMes))
    setMensagem('')
  }

  function voltarParaHoje() {
    const dataAtual = hojeReal()
    setAnoAtual(dataAtual.getFullYear())
    setMesAtual(dataAtual.getMonth())
    setDiaSelecionado(dataAtual.getDate())
    setMensagem('')
  }

  function atualizarCampo(campo, valor) {
    setFormulario((anterior) => ({ ...anterior, [campo]: valor }))
  }

  function gravarEvento(evento) {
    evento.preventDefault()
    if (!formulario.titulo.trim() || !formulario.horario.trim()) {
      setMensagem('Informe pelo menos o título e o horário do evento.')
      mostrarToast('Informe título e horário para salvar o evento.', 'aviso')
      return
    }

    const novoEvento = {
      id: criarId(),
      data: dataSelecionadaISO,
      titulo: formulario.titulo.trim(),
      horario: formulario.horario,
      local: formulario.local.trim() || 'Sem local definido',
      observacoes: formulario.observacoes.trim(),
      status: 'Pendente',
    }

    setEventos((lista) => [...lista, novoEvento])
    setFormulario({ titulo: '', horario: '', local: '', observacoes: '' })
    setMensagem('Evento gravado para esta data.')
    mostrarToast('Evento gravado na agenda.')
  }

  function alternarConclusaoConsulta(id) {
    let mensagem = ''
    setConsultas((antigas) => antigas.map((consulta) => {
      if (consulta.id !== id) return consulta
      const novoStatus = consulta.status === 'Concluída' ? 'Pendente' : 'Concluída'
      mensagem = novoStatus === 'Concluída' ? 'Consulta marcada como concluída.' : 'Consulta voltou para pendente.'
      return { ...consulta, status: novoStatus }
    }))
    mostrarToast(mensagem || 'Consulta atualizada.')
  }

  function alternarConclusaoEvento(id) {
    let mensagem = ''
    setEventos((antigos) => antigos.map((evento) => {
      if (evento.id !== id) return evento
      const novoStatus = evento.status === 'Concluído' ? 'Pendente' : 'Concluído'
      mensagem = novoStatus === 'Concluído' ? 'Evento marcado como concluído.' : 'Evento voltou para pendente.'
      return { ...evento, status: novoStatus }
    }))
    mostrarToast(mensagem || 'Evento atualizado.')
  }

  function removerEvento(id) {
    if (!confirmarAcao('Deseja remover este evento da agenda?')) return
    setEventos((lista) => lista.filter((evento) => evento.id !== id))
    mostrarToast('Evento removido da agenda.', 'aviso')
  }

  return (
    <div className="pagina pagina-com-fab">
      <div className="linha-entre linha-topo-pagina">
        <div>
          <h3>Calendário</h3>
          <p>Escolha uma data e registre compromissos.</p>
        </div>
        <Link className="link-destaque" to="/eventos">Ver todos</Link>
      </div>

      <Cartao className="calendario">
        <div className="linha-entre">
          <button type="button" className="controle-calendario" onClick={() => mudarMes(-1)} aria-label="Mês anterior">‹</button>
          <h3>{nomesMeses[mesAtual]} {anoAtual}</h3>
          <button type="button" className="controle-calendario" onClick={() => mudarMes(1)} aria-label="Próximo mês">›</button>
        </div>
        <div className="dias-semana">{diasSemana.map((d, i) => <span key={i}>{d}</span>)}</div>
        <div className="grade-dias">
          {Array.from({ length: primeiroDiaSemana }).map((_, index) => <span className="dia vazio" key={`vazio-${index}`} />)}
          {Array.from({ length: totalDias }, (_, i) => i + 1).map((dia) => {
            const iso = paraDataISO(anoAtual, mesAtual, dia)
            const temItens = datasComItens.has(iso)
            return (
              <button
                type="button"
                className={`${dia === diaSelecionado ? 'dia ativo' : 'dia'} ${temItens ? 'tem-evento' : ''} ${iso === dataHojeISO ? 'dia-hoje' : ''}`}
                key={dia}
                onClick={() => { setDiaSelecionado(dia); setMensagem('') }}
                aria-label={`Selecionar dia ${dia}`}
              >
                {dia}
              </button>
            )
          })}
        </div>
        {!estaNoHoje ? <Botao variante="claro" className="largura-total botao-hoje" onClick={voltarParaHoje}>Ir para hoje</Botao> : null}
      </Cartao>

      <div className="linha-entre linha-data-selecionada">
        <h3>{formatarDataCompleta(dataSelecionadaISO)}</h3>
        <span className="selo selo-confirmada">{consultasDoDia.length + eventosDoDia.length} itens</span>
      </div>

      {consultasDoDia.map((consulta) => (
        <Cartao key={consulta.id} className="cartao-animado">
          <div className="item-lista">
            <strong>{consulta.horario}</strong>
            <div><strong>{consulta.especialidade}</strong><span>{consulta.medico}</span><small>{consulta.local}</small></div>
            <SeloStatus status={consulta.status} />
          </div>
          <div className="acoes-card">
            <Link to={`/consulta/${consulta.id}`}><Botao variante="claro" className="largura-total">Ver detalhes</Botao></Link>
            <Botao variante={consulta.status === 'Concluída' ? 'claro' : 'primario'} className="largura-total" onClick={() => alternarConclusaoConsulta(consulta.id)}>
              {consulta.status === 'Concluída' ? 'Desmarcar e voltar para pendente' : 'Marcar consulta como concluída'}
            </Botao>
          </div>
        </Cartao>
      ))}

      {eventosDoDia.map((evento) => (
        <Cartao key={evento.id} className="cartao-animado">
          <div className="item-lista">
            <strong>{evento.horario}</strong>
            <div>
              <strong>{evento.titulo}</strong>
              <span>{evento.local}</span>
              {evento.observacoes ? <small>{evento.observacoes}</small> : null}
            </div>
            <SeloStatus status={evento.status} />
          </div>
          <div className="acoes-card">
            <Botao variante={evento.status === 'Concluído' ? 'claro' : 'primario'} className="largura-total" onClick={() => alternarConclusaoEvento(evento.id)}>
              {evento.status === 'Concluído' ? 'Desmarcar evento' : 'Marcar evento como concluído'}
            </Botao>
            <Botao variante="perigo" className="largura-total" onClick={() => removerEvento(evento.id)}>Remover evento</Botao>
          </div>
        </Cartao>
      ))}

      {!consultasDoDia.length && !eventosDoDia.length ? (
        <Cartao><EstadoVazio titulo="Dia livre" texto="Nenhum evento cadastrado para esta data. Grave um compromisso abaixo." /></Cartao>
      ) : null}

      <Cartao id="formulario-evento-agenda">
        <h3>Gravar evento neste dia</h3>
        <form className="formulario-evento" onSubmit={gravarEvento}>
          <CampoEntrada rotulo="Título do evento" value={formulario.titulo} onChange={(e) => atualizarCampo('titulo', e.target.value)} placeholder="Ex: Retorno médico" />
          <CampoEntrada rotulo="Horário" type="time" value={formulario.horario} onChange={(e) => atualizarCampo('horario', e.target.value)} />
          <CampoEntrada rotulo="Local" value={formulario.local} onChange={(e) => atualizarCampo('local', e.target.value)} placeholder="Ex: Clínica Cuidar Mais" />
          <CampoTexto rotulo="Observações" value={formulario.observacoes} onChange={(e) => atualizarCampo('observacoes', e.target.value)} placeholder="Detalhes importantes" />
          {mensagem ? <p className={mensagem.includes('gravado') ? 'sucesso' : 'erro'}>{mensagem}</p> : null}
          <Botao tipo="submit" className="largura-total">Salvar evento</Botao>
        </form>
      </Cartao>
      <a href="#formulario-evento-agenda" className="botao-flutuante" aria-label="Adicionar evento"><Plus size={22} /></a>
    </div>
  )
}
