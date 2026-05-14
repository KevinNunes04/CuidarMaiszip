import { Printer } from 'lucide-react'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { consultasIniciais } from '../dados/dadosConsultas.js'
import { medicamentosIniciais } from '../dados/dadosMedicamentos.js'
import { examesIniciais } from '../dados/dadosExames.js'
import { historicoSaudeInicial } from '../dados/dadosHistoricoSaude.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'

export default function ResumoPaciente({ usuario }) {
  const [consultas] = useArmazenamentoLocal('cuidarMaisConsultas', consultasIniciais)
  const [medicamentos] = useArmazenamentoLocal('cuidarMaisMedicamentos', medicamentosIniciais)
  const [exames] = useArmazenamentoLocal('cuidarMaisExames', examesIniciais)
  const [historico] = useArmazenamentoLocal('cuidarMaisHistoricoSaude', historicoSaudeInicial)
  const ultimaPressao = (historico.pressao || []).slice(-1)[0]
  const ultimaGlicemia = (historico.glicemia || []).slice(-1)[0]

  return (
    <div className="pagina">
      <Cartao className="resumo-impressao">
        <div className="linha-entre">
          <div>
            <h2>Resumo do Paciente</h2>
            <p>Documento rápido para atendimento.</p>
          </div>
          <Botao onClick={() => window.print()}><Printer size={16} /> Imprimir</Botao>
        </div>

        <dl className="lista-detalhes detalhes-impressao">
          <dt>Paciente</dt><dd>{usuario?.nome}</dd>
          <dt>Idade</dt><dd>{usuario?.idade} anos</dd>
          <dt>CPF</dt><dd>{usuario?.cpf}</dd>
          <dt>Convênio</dt><dd>{usuario?.convenio}</dd>
          <dt>Telefone</dt><dd>{usuario?.telefone}</dd>
          <dt>Condições</dt><dd>{usuario?.condicoes}</dd>
          <dt>Alergias</dt><dd>{usuario?.alergias}</dd>
          <dt>Tipo sanguíneo</dt><dd>{usuario?.tipoSanguineo}</dd>
          <dt>Contato de emergência</dt><dd>{usuario?.contatoEmergencia}</dd>
        </dl>
      </Cartao>

      <Cartao>
        <h3>Últimos sinais registrados</h3>
        <p>Pressão: {ultimaPressao ? `${ultimaPressao.sistolica}/${ultimaPressao.diastolica} mmHg` : '-'}</p>
        <p>Glicemia: {ultimaGlicemia ? `${ultimaGlicemia.valor} mg/dL` : '-'}</p>
      </Cartao>

      <Cartao>
        <h3>Medicamentos em uso</h3>
        {medicamentos.map((item) => <p key={item.id}>{item.nome} · {item.horario} · {item.instrucao}</p>)}
      </Cartao>

      <Cartao>
        <h3>Consultas e exames</h3>
        {[...consultas.slice(0, 3), ...exames.slice(0, 2)].map((item) => (
          <div className="linha-config" key={`${item.id}-${item.titulo || item.especialidade}`}>
            <span>{item.especialidade || item.titulo}</span>
            <SeloStatus status={item.status} />
          </div>
        ))}
      </Cartao>
    </div>
  )
}
