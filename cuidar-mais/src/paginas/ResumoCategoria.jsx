import { Link, useParams } from 'react-router-dom'
import { CalendarDays, ClipboardList, Pill } from 'lucide-react'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { consultasIniciais } from '../dados/dadosConsultas.js'
import { examesIniciais } from '../dados/dadosExames.js'
import { medicamentosIniciais } from '../dados/dadosMedicamentos.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { mostrarToast } from '../utilidades/toast.js'

function normalizar(texto) {
  return String(texto || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

const configuracoes = {
  medicamentos: {
    titulo: 'Medicamentos pendentes',
    descricao: 'Veja quais remédios ainda precisam de atenção e marque como tomado quando concluir.',
    caminhoTodos: '/medicamentos',
    textoTodos: 'Ir para medicamentos',
    icone: Pill,
  },
  exames: {
    titulo: 'Exames pendentes',
    descricao: 'Acompanhe exames agendados ou pendentes, com data e preparo necessário.',
    caminhoTodos: '/exames',
    textoTodos: 'Ir para exames',
    icone: ClipboardList,
  },
  consultas: {
    titulo: 'Consultas pendentes',
    descricao: 'Veja suas próximas consultas e marque como concluída depois do atendimento.',
    caminhoTodos: '/agenda',
    textoTodos: 'Ir para agenda',
    icone: CalendarDays,
  },
}

export default function ResumoCategoria() {
  const { tipo = 'medicamentos' } = useParams()
  const config = configuracoes[tipo] || configuracoes.medicamentos
  const Icone = config.icone

  const [medicamentos, setMedicamentos] = useArmazenamentoLocal('cuidarMaisMedicamentos', medicamentosIniciais)
  const [exames, setExames] = useArmazenamentoLocal('cuidarMaisExames', examesIniciais)
  const [consultas, setConsultas] = useArmazenamentoLocal('cuidarMaisConsultas', consultasIniciais)

  const medicamentosPendentes = medicamentos.filter((item) => item.status !== 'Tomado')
  const examesPendentes = exames.filter((item) => normalizar(item.status) !== 'concluido')
  const consultasPendentes = consultas.filter((item) => item.status !== 'Concluída')

  function alternarMedicamento(id) {
    let mensagem = ''
    setMedicamentos((lista) => lista.map((item) => {
      if (item.id !== id) return item
      const novoStatus = item.status === 'Tomado' ? 'Pendente' : 'Tomado'
      mensagem = novoStatus === 'Tomado' ? `${item.nome} marcado como tomado.` : `${item.nome} voltou para pendente.`
      return { ...item, status: novoStatus }
    }))
    mostrarToast(mensagem || 'Medicamento atualizado.')
  }

  function alternarExame(id) {
    let mensagem = ''
    setExames((lista) => lista.map((item) => {
      if (item.id !== id) return item
      const concluido = normalizar(item.status) === 'concluido'
      const novoStatus = concluido ? 'Pendente' : 'Concluído'
      mensagem = novoStatus === 'Concluído' ? 'Exame marcado como concluído.' : 'Exame voltou para pendente.'
      return { ...item, status: novoStatus }
    }))
    mostrarToast(mensagem || 'Exame atualizado.')
  }

  function alternarConsulta(id) {
    let mensagem = ''
    setConsultas((lista) => lista.map((item) => {
      if (item.id !== id) return item
      const novoStatus = item.status === 'Concluída' ? 'Pendente' : 'Concluída'
      mensagem = novoStatus === 'Concluída' ? 'Consulta marcada como concluída.' : 'Consulta voltou para pendente.'
      return { ...item, status: novoStatus }
    }))
    mostrarToast(mensagem || 'Consulta atualizada.')
  }

  const lista = tipo === 'exames' ? examesPendentes : tipo === 'consultas' ? consultasPendentes : medicamentosPendentes

  return (
    <div className="pagina pagina-resumo-categoria">
      <Cartao className="cartao-resumo-categoria-destaque">
        <div className="item-lista item-resumo-categoria-topo">
          <Icone size={26} />
          <div>
            <h3>{config.titulo}</h3>
            <p>{config.descricao}</p>
          </div>
          <strong>{lista.length}</strong>
        </div>
      </Cartao>

      {!lista.length ? (
        <Cartao>
          <EstadoVazio titulo="Nada pendente por aqui" texto="Quando houver algo para acompanhar, o detalhe aparecerá nesta tela." />
        </Cartao>
      ) : null}

      {tipo === 'medicamentos' ? medicamentosPendentes.map((medicamento) => (
        <Cartao key={medicamento.id} className="cartao-detalhe-resumo">
          <div className="item-lista item-resumo-clicavel">
            <Pill />
            <div>
              <strong>{medicamento.nome}</strong>
              <span>{medicamento.horario}</span>
              <small>{medicamento.instrucao}</small>
            </div>
            <SeloStatus status={medicamento.status} />
          </div>
          <Botao className="largura-total" onClick={() => alternarMedicamento(medicamento.id)}>Marcar como tomado</Botao>
        </Cartao>
      )) : null}

      {tipo === 'exames' ? examesPendentes.map((exame) => (
        <Cartao key={exame.id} className="cartao-detalhe-resumo">
          <div className="item-lista item-resumo-clicavel">
            <ClipboardList />
            <div>
              <strong>{exame.titulo}</strong>
              <span>{exame.data}</span>
              <small>{exame.preparo}</small>
            </div>
            <SeloStatus status={exame.status} />
          </div>
          <Botao className="largura-total" onClick={() => alternarExame(exame.id)}>Marcar exame como concluído</Botao>
        </Cartao>
      )) : null}

      {tipo === 'consultas' ? consultasPendentes.map((consulta) => (
        <Cartao key={consulta.id} className="cartao-detalhe-resumo">
          <div className="item-lista item-resumo-clicavel">
            <CalendarDays />
            <div>
              <strong>{consulta.especialidade}</strong>
              <span>{consulta.medico}</span>
              <small>{consulta.data} · {consulta.horario}</small>
            </div>
            <SeloStatus status={consulta.status} />
          </div>
          <div className="grade-botoes-resumo">
            <Link to={`/consulta/${consulta.id}`} className="botao botao-claro">Detalhes</Link>
            <Botao onClick={() => alternarConsulta(consulta.id)}>Concluir</Botao>
          </div>
        </Cartao>
      )) : null}

      <Link className="botao botao-claro largura-total" to={config.caminhoTodos}>{config.textoTodos}</Link>
    </div>
  )
}
