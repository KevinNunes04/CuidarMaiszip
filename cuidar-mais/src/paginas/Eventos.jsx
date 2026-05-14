import { Link } from 'react-router-dom'
import { CalendarDays } from 'lucide-react'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { consultasIniciais } from '../dados/dadosConsultas.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { formatarDataBR } from '../utilidades/datas.js'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

export default function Eventos() {
  const [eventos, setEventos] = useArmazenamentoLocal('cuidarMaisEventosAgenda', [])
  const [consultas, setConsultas] = useArmazenamentoLocal('cuidarMaisConsultas', consultasIniciais)

  const itens = [
    ...consultas.map((item) => ({ ...item, origem: 'consulta', titulo: item.especialidade, descricao: item.medico, horario: item.horario })),
    ...eventos.map((item) => ({ ...item, origem: 'evento', descricao: item.local })),
  ].sort((a, b) => `${a.data} ${a.horario}`.localeCompare(`${b.data} ${b.horario}`))

  function alternar(item) {
    if (item.origem === 'consulta') {
      let mensagem = ''
      setConsultas((lista) => lista.map((consulta) => {
        if (consulta.id !== item.id) return consulta
        const novoStatus = consulta.status === 'Concluída' ? 'Pendente' : 'Concluída'
        mensagem = novoStatus === 'Concluída' ? 'Consulta concluída.' : 'Consulta voltou para pendente.'
        return { ...consulta, status: novoStatus }
      }))
      mostrarToast(mensagem || 'Consulta atualizada.')
      return
    }
    let mensagem = ''
    setEventos((lista) => lista.map((evento) => {
      if (evento.id !== item.id) return evento
      const novoStatus = evento.status === 'Concluído' ? 'Pendente' : 'Concluído'
      mensagem = novoStatus === 'Concluído' ? 'Evento concluído.' : 'Evento voltou para pendente.'
      return { ...evento, status: novoStatus }
    }))
    mostrarToast(mensagem || 'Evento atualizado.')
  }

  function remover(item) {
    if (item.origem !== 'evento') return
    if (!confirmarAcao('Deseja remover este evento?')) return
    setEventos((lista) => lista.filter((evento) => evento.id !== item.id))
    mostrarToast('Evento removido.', 'aviso')
  }

  return (
    <div className="pagina">
      <div className="linha-entre linha-topo-pagina">
        <div>
          <h3>Todos os eventos</h3>
          <p>Consultas e eventos manuais em um só lugar.</p>
        </div>
        <Link className="link-destaque" to="/agenda">Agenda</Link>
      </div>

      {!itens.length ? <Cartao><EstadoVazio titulo="Nenhum evento" texto="Crie um evento na agenda para ele aparecer aqui." /></Cartao> : null}

      {itens.map((item) => (
        <Cartao key={`${item.origem}-${item.id}`} className="cartao-animado">
          <div className="item-lista">
            <CalendarDays />
            <div>
              <strong>{item.titulo}</strong>
              <span>{formatarDataBR(item.data)} · {item.horario}</span>
              <small>{item.descricao}</small>
            </div>
            <SeloStatus status={item.status} />
          </div>
          <div className="acoes-card">
            <Botao variante={item.status === 'Concluída' || item.status === 'Concluído' ? 'claro' : 'primario'} className="largura-total" onClick={() => alternar(item)}>
              {item.status === 'Concluída' || item.status === 'Concluído' ? 'Voltar para pendente' : 'Marcar como concluído'}
            </Botao>
            {item.origem === 'consulta' ? <Link to={`/consulta/${item.id}`}><Botao variante="claro" className="largura-total">Ver consulta</Botao></Link> : <Botao variante="perigo" className="largura-total" onClick={() => remover(item)}>Remover evento</Botao>}
          </div>
        </Cartao>
      ))}
    </div>
  )
}
