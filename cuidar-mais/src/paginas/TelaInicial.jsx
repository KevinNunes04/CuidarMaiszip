import { Link } from 'react-router-dom'
import { Activity, CalendarDays, CheckCircle2, FileText, HeartPulse, Pill, Settings2 } from 'lucide-react'
import Cartao from '../componentes/Cartao.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import AvatarUsuario from '../componentes/AvatarUsuario.jsx'
import { consultasIniciais } from '../dados/dadosConsultas.js'
import { medicamentosIniciais } from '../dados/dadosMedicamentos.js'
import { examesIniciais } from '../dados/dadosExames.js'
import { checklistInicial } from '../dados/dadosChecklist.js'
import { atalhosDisponiveis, atalhosPadrao } from '../dados/dadosAtalhos.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'

export default function TelaInicial({ usuario }) {
  const [consultas] = useArmazenamentoLocal('cuidarMaisConsultas', consultasIniciais)
  const [medicamentos] = useArmazenamentoLocal('cuidarMaisMedicamentos', medicamentosIniciais)
  const [exames] = useArmazenamentoLocal('cuidarMaisExames', examesIniciais)
  const [checklist] = useArmazenamentoLocal('cuidarMaisChecklist', checklistInicial)
  const [atalhos, setAtalhos] = useArmazenamentoLocal('cuidarMaisAtalhos', atalhosPadrao)

  const proxima = consultas.find((consulta) => consulta.status !== 'Concluída') || consultas[0]
  const medicamentosPendentes = medicamentos.filter((item) => item.status !== 'Tomado')
  const examesPendentes = exames.filter((item) => item.status !== 'Concluído')
  const tarefasPendentes = checklist.filter((item) => !item.concluido).length
  const atalhosSelecionados = atalhosDisponiveis.filter((atalho) => atalhos.includes(atalho.id))

  function alternarAtalho(id) {
    setAtalhos((atuais) => atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id])
  }

  return (
    <div className="pagina pagina-inicial">
      <div className="linha-entre topo-inicio">
        <div>
          <h1>Olá, {usuario?.nome?.split(' ')[0]}!</h1>
          <p>{tarefasPendentes ? `${tarefasPendentes} tarefas pedem atenção hoje.` : 'Tudo certo por enquanto.'}</p>
        </div>
        <AvatarUsuario usuario={usuario} tamanho="grande" />
      </div>

      <div className="grade-resumo resumo-inicio">
        <Link to="/resumo/medicamentos" className="cartao cartao-resumo-home" aria-label="Ver medicamentos pendentes"><strong>{medicamentosPendentes.length}</strong><span>Medicamentos</span></Link>
        <Link to="/resumo/exames" className="cartao cartao-resumo-home" aria-label="Ver exames pendentes"><strong>{examesPendentes.length}</strong><span>Exames</span></Link>
        <Link to="/resumo/consultas" className="cartao cartao-resumo-home" aria-label="Ver consultas pendentes"><strong>{consultas.filter((c) => c.status !== 'Concluída').length}</strong><span>Consultas</span></Link>
      </div>

      <Cartao className="cartao-home cartao-status-dia">
        <div className="linha-entre">
          <div>
            <h3>Status de hoje</h3>
            <p>{tarefasPendentes ? 'Algumas ações ainda estão pendentes.' : 'Tudo concluído. Pode respirar tranquila.'}</p>
          </div>
          <HeartPulse />
        </div>
        <div className="acoes-status-dia">
          <Link className="link-destaque link-destaque-largo" to="/resumo-de-hoje">Ver resumo de hoje</Link>
          <Link className="link-destaque link-destaque-largo" to="/checklist-do-dia">Abrir checklist</Link>
        </div>
      </Cartao>

      <Cartao className="cartao-home cartao-atalhos-home">
        <div className="cabecalho-cartao">
          <h3>Atalhos</h3>
          <Link className="link-destaque" to="/configuracoes">Editar</Link>
        </div>
        <div className="grade-atalhos">
          {atalhosSelecionados.map((atalho) => (
            <Link key={atalho.id} to={atalho.caminho} className="atalho-card">{atalho.texto}</Link>
          ))}
        </div>
        <details className="editor-atalhos">
          <summary><Settings2 size={14} /> Personalizar atalhos</summary>
          <div className="grade-opcoes-atalhos">
            {atalhosDisponiveis.map((atalho) => (
              <label key={atalho.id} className="opcao-check">
                <input type="checkbox" checked={atalhos.includes(atalho.id)} onChange={() => alternarAtalho(atalho.id)} />
                <span>{atalho.texto}</span>
              </label>
            ))}
          </div>
        </details>
      </Cartao>

      <Cartao className="cartao-home">
        <div className="cabecalho-cartao">
          <h3>Próxima consulta</h3>
          <Link className="link-destaque" to="/agenda">Ver todas</Link>
        </div>
        {proxima ? (
          <div className="item-lista item-inicio item-consulta-inicio">
            <CalendarDays />
            <div>
              <strong>{proxima.especialidade}</strong>
              <span>{proxima.medico}</span>
              <small>{proxima.data} · {proxima.horario}</small>
            </div>
            <SeloStatus status={proxima.status} />
          </div>
        ) : <EstadoVazio titulo="Nenhuma consulta" texto="Você ainda não possui consultas cadastradas." />}
      </Cartao>

      <Cartao className="cartao-home">
        <div className="cabecalho-cartao">
          <h3>Medicamentos de hoje</h3>
          <Link className="link-destaque" to="/medicamentos">Ver todos</Link>
        </div>
        {medicamentos.length ? (
          <div className="lista-inicio">
            {medicamentos.slice(0, 2).map((med) => (
              <div className="item-lista item-inicio item-medicamento-inicio" key={med.id}>
                <Pill />
                <div><strong>{med.nome}</strong><span>{med.horario} · {med.instrucao}</span></div>
                <SeloStatus status={med.status} />
              </div>
            ))}
          </div>
        ) : <EstadoVazio titulo="Sem medicamentos" texto="Adicione um medicamento para acompanhar seus horários." />}
      </Cartao>

      <Cartao className="cartao-saude cartao-home">
        <div className="cabecalho-cartao cabecalho-saude">
          <h3>Saúde</h3>
          <Link className="link-destaque" to="/historico-saude">Ver histórico</Link>
        </div>
        <div className="grade-resumo duas-colunas grade-saude-inicio">
          <div className="mini-card"><Activity size={18} /><strong>Pressão arterial</strong><span>Normal</span></div>
          <div className="mini-card"><FileText size={18} /><strong>Glicemia</strong><span>98 mg/dL</span></div>
        </div>
      </Cartao>

      <Cartao className="cartao-home">
        <div className="cabecalho-cartao">
          <h3>Linha do tempo</h3>
          <Link className="link-destaque" to="/linha-do-tempo">Ver tudo</Link>
        </div>
        <div className="item-lista item-inicio">
          <CheckCircle2 />
          <div>
            <strong>Última atividade</strong>
            <span>Checklist e registros aparecem juntos nessa área.</span>
          </div>
        </div>
      </Cartao>
    </div>
  )
}
