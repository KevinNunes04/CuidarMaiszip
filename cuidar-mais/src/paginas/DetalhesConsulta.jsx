import { useNavigate, useParams } from 'react-router-dom'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { consultasIniciais } from '../dados/dadosConsultas.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

export default function DetalhesConsulta() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [consultas, setConsultas] = useArmazenamentoLocal('cuidarMaisConsultas', consultasIniciais)
  const consulta = consultas.find((item) => item.id === id) || consultas[0] || consultasIniciais[0]

  function alternarConclusao() {
    let mensagem = ''
    setConsultas((antigas) => antigas.map((item) => {
      if (item.id !== consulta.id) return item
      const novoStatus = item.status === 'Concluída' ? 'Pendente' : 'Concluída'
      mensagem = novoStatus === 'Concluída' ? 'Consulta marcada como concluída.' : 'Consulta voltou para pendente.'
      return { ...item, status: novoStatus }
    }))
    mostrarToast(mensagem || 'Consulta atualizada.')
  }

  return (
    <div className="pagina">
      <Cartao>
        <div className="perfil-medico"><div className="avatar medico">DR</div><div><h2>{consulta.especialidade}</h2><p>{consulta.medico}</p></div></div>
        <dl className="lista-detalhes">
          <dt>Data e horário</dt><dd>{consulta.data} · {consulta.horario}</dd>
          <dt>Local</dt><dd>{consulta.local}</dd>
          <dt>Convênio</dt><dd>{consulta.convenio}</dd>
          <dt>Status</dt><dd><SeloStatus status={consulta.status} /></dd>
          <dt>Observações</dt><dd>{consulta.observacoes}</dd>
        </dl>
        <Botao variante={consulta.status === 'Concluída' ? 'claro' : 'primario'} className="largura-total" onClick={alternarConclusao}>
          {consulta.status === 'Concluída' ? 'Desmarcar e voltar para pendente' : 'Marcar consulta como concluída'}
        </Botao>
        <Botao variante="perigo" className="largura-total" onClick={() => { if (confirmarAcao('Deseja cancelar esta consulta?')) mostrarToast('Cancelamento de consulta simulado.', 'aviso') }}>Cancelar consulta</Botao>
        <Botao variante="claro" className="largura-total" onClick={() => navegar('/agenda')}>Voltar para agenda</Botao>
      </Cartao>
    </div>
  )
}
