import { CalendarDays, CheckCircle2, HeartPulse, Pill } from 'lucide-react'
import Cartao from '../componentes/Cartao.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { consultasIniciais } from '../dados/dadosConsultas.js'
import { medicamentosIniciais } from '../dados/dadosMedicamentos.js'
import { checklistInicial } from '../dados/dadosChecklist.js'
import { historicoSaudeInicial } from '../dados/dadosHistoricoSaude.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { formatarDataBR } from '../utilidades/datas.js'

export default function LinhaDoTempo() {
  const [consultas] = useArmazenamentoLocal('cuidarMaisConsultas', consultasIniciais)
  const [eventos] = useArmazenamentoLocal('cuidarMaisEventosAgenda', [])
  const [medicamentos] = useArmazenamentoLocal('cuidarMaisMedicamentos', medicamentosIniciais)
  const [checklist] = useArmazenamentoLocal('cuidarMaisChecklist', checklistInicial)
  const [historico] = useArmazenamentoLocal('cuidarMaisHistoricoSaude', historicoSaudeInicial)

  const itens = [
    ...consultas.map((item) => ({ id: `c-${item.id}`, data: item.data, titulo: item.especialidade, subtitulo: item.medico, status: item.status, tipo: 'Consulta', Icone: CalendarDays })),
    ...eventos.map((item) => ({ id: `e-${item.id}`, data: item.data, titulo: item.titulo, subtitulo: `${item.horario} · ${item.local}`, status: item.status, tipo: 'Evento', Icone: CalendarDays })),
    ...medicamentos.map((item) => ({ id: `m-${item.id}`, data: '2026-05-12', titulo: item.nome, subtitulo: `${item.horario} · ${item.instrucao}`, status: item.status, tipo: 'Medicamento', Icone: Pill })),
    ...checklist.map((item) => ({ id: `t-${item.id}`, data: '2026-05-12', titulo: item.titulo, subtitulo: `${item.horario || 'Sem horário'} · ${item.categoria}`, status: item.concluido ? 'Concluído' : 'Pendente', tipo: 'Checklist', Icone: CheckCircle2 })),
    ...(historico.pressao || []).slice(-3).map((item) => ({ id: `h-${item.id}`, data: item.data, titulo: 'Pressão registrada', subtitulo: `${item.sistolica}/${item.diastolica} mmHg`, status: 'Registrado', tipo: 'Saúde', Icone: HeartPulse })),
  ].sort((a, b) => b.data.localeCompare(a.data))

  return (
    <div className="pagina">
      <Cartao>
        <h3>Linha do tempo</h3>
        <p>Uma visão unificada de consultas, eventos, medicamentos, checklist e saúde.</p>
      </Cartao>
      {!itens.length ? <Cartao><EstadoVazio titulo="Nada registrado" texto="As movimentações do app aparecem aqui." /></Cartao> : null}
      <div className="linha-tempo">
        {itens.map(({ id, data, titulo, subtitulo, status, tipo, Icone }) => (
          <Cartao key={id} className="item-tempo cartao-animado">
            <div className="marcador-tempo"><Icone size={17} /></div>
            <div className="conteudo-tempo">
              <small>{formatarDataBR(data)} · {tipo}</small>
              <strong>{titulo}</strong>
              <span>{subtitulo}</span>
            </div>
            <SeloStatus status={status} />
          </Cartao>
        ))}
      </div>
    </div>
  )
}
