import { Link } from 'react-router-dom'
import { AlertTriangle, CalendarDays, CheckCircle2, ClipboardList, HeartPulse, Pill } from 'lucide-react'
import Cartao from '../componentes/Cartao.jsx'
import Botao from '../componentes/Botao.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { consultasIniciais } from '../dados/dadosConsultas.js'
import { medicamentosIniciais } from '../dados/dadosMedicamentos.js'
import { checklistInicial } from '../dados/dadosChecklist.js'
import { examesIniciais } from '../dados/dadosExames.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { dataHojeISO, formatarDataCompleta } from '../utilidades/datas.js'

function horaParaNumero(hora = '') {
  const [h = '0', m = '0'] = hora.split(':')
  return Number(h) * 60 + Number(m)
}

export default function ResumoHoje() {
  const hoje = dataHojeISO()
  const [consultas] = useArmazenamentoLocal('cuidarMaisConsultas', consultasIniciais)
  const [medicamentos] = useArmazenamentoLocal('cuidarMaisMedicamentos', medicamentosIniciais)
  const [checklist] = useArmazenamentoLocal('cuidarMaisChecklist', checklistInicial)
  const [exames] = useArmazenamentoLocal('cuidarMaisExames', examesIniciais)
  const [eventos] = useArmazenamentoLocal('cuidarMaisEventosAgenda', [])

  const consultasHoje = consultas.filter((item) => item.data === hoje)
  const eventosHoje = eventos.filter((item) => item.data === hoje)
  const medicamentosPendentes = medicamentos.filter((item) => item.status !== 'Tomado')
  const tarefasPendentes = checklist.filter((item) => !item.concluido)
  const examesAtencao = exames.filter((item) => item.status !== 'Concluído').slice(0, 2)

  const itens = [
    ...medicamentos.map((item) => ({ id: `med-${item.id}`, horario: item.horario, titulo: item.nome, descricao: item.instrucao, tipo: 'Medicamento', status: item.status, caminho: '/medicamentos', Icone: Pill })),
    ...checklist.map((item) => ({ id: `check-${item.id}`, horario: item.horario || '23:59', titulo: item.titulo, descricao: item.categoria, tipo: 'Checklist', status: item.concluido ? 'Concluído' : 'Pendente', caminho: '/checklist-do-dia', Icone: ClipboardList })),
    ...consultasHoje.map((item) => ({ id: `consulta-${item.id}`, horario: item.horario, titulo: item.especialidade, descricao: item.medico, tipo: 'Consulta', status: item.status, caminho: `/consulta/${item.id}`, Icone: CalendarDays })),
    ...eventosHoje.map((item) => ({ id: `evento-${item.id}`, horario: item.horario, titulo: item.titulo, descricao: item.local, tipo: 'Evento', status: item.status, caminho: '/agenda', Icone: CalendarDays })),
  ].sort((a, b) => horaParaNumero(a.horario).toString().localeCompare(horaParaNumero(b.horario).toString(), undefined, { numeric: true }))

  const concluidos = itens.filter((item) => ['Tomado', 'Concluído', 'Concluída'].includes(item.status)).length
  const percentual = itens.length ? Math.round((concluidos / itens.length) * 100) : 100
  const temAtencao = medicamentosPendentes.length || tarefasPendentes.length || examesAtencao.length

  return (
    <div className="pagina pagina-resumo-hoje">
      <Cartao className={`cartao-status-dia ${temAtencao ? 'status-atencao' : 'status-ok'}`}>
        <div className="linha-entre">
          <div>
            <h3>{temAtencao ? 'Atenção ao dia' : 'Hoje está tudo certo'}</h3>
            <p>{formatarDataCompleta(hoje)}</p>
          </div>
          <div className="progresso-circular">{percentual}%</div>
        </div>
        <p className="texto-status-dia">
          {temAtencao ? `${medicamentosPendentes.length} remédios, ${tarefasPendentes.length} tarefas e ${examesAtencao.length} exames pedem atenção.` : 'Não há pendências importantes no momento.'}
        </p>
      </Cartao>

      {examesAtencao.length ? (
        <Cartao className="cartao-alerta-dia">
          <div className="item-lista">
            <AlertTriangle />
            <div>
              <strong>Preparos importantes</strong>
              <span>{examesAtencao.map((item) => `${item.titulo}: ${item.preparo}`).join(' · ')}</span>
            </div>
          </div>
        </Cartao>
      ) : null}

      <div className="grade-resumo resumo-inicio">
        <Cartao><strong>{medicamentosPendentes.length}</strong><span>Remédios</span></Cartao>
        <Cartao><strong>{tarefasPendentes.length}</strong><span>Tarefas</span></Cartao>
        <Cartao><strong>{consultasHoje.length + eventosHoje.length}</strong><span>Agenda</span></Cartao>
      </div>

      <Cartao>
        <div className="cabecalho-cartao">
          <h3>Roteiro de hoje</h3>
          <SeloStatus status={`${concluidos}/${itens.length || 0}`} />
        </div>
        {!itens.length ? <EstadoVazio titulo="Dia livre" texto="Sem itens cadastrados para hoje. Aproveite para registrar sua saúde ou organizar a agenda." /> : null}
        <div className="lista-roteiro-hoje">
          {itens.map(({ id, horario, titulo, descricao, tipo, status, caminho, Icone }) => (
            <Link key={id} to={caminho} className="item-roteiro-hoje">
              <div className="marcador-tempo"><Icone size={17} /></div>
              <div>
                <strong>{horario === '23:59' ? 'Sem horário' : horario} · {titulo}</strong>
                <span>{tipo} · {descricao}</span>
              </div>
              <SeloStatus status={status} />
            </Link>
          ))}
        </div>
      </Cartao>

      <Cartao>
        <div className="item-lista">
          <HeartPulse />
          <div>
            <strong>Registro rápido de saúde</strong>
            <span>Anote pressão, glicemia, peso ou batimentos quando precisar.</span>
          </div>
        </div>
        <Link to="/historico-saude"><Botao className="largura-total">Registrar saúde</Botao></Link>
      </Cartao>

      <div className="grade-dupla">
        <Link to="/checklist-do-dia"><Botao variante="claro" className="largura-total"><CheckCircle2 size={16}/> Checklist</Botao></Link>
        <Link to="/agenda"><Botao variante="claro" className="largura-total"><CalendarDays size={16}/> Agenda</Botao></Link>
      </div>
    </div>
  )
}
