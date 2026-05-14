import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import Cartao from '../componentes/Cartao.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { consultasIniciais } from '../dados/dadosConsultas.js'
import { medicamentosIniciais } from '../dados/dadosMedicamentos.js'
import { examesIniciais } from '../dados/dadosExames.js'
import { documentosIniciais } from '../dados/dadosDocumentos.js'
import { notificacoesIniciais } from '../dados/dadosNotificacoes.js'
import { contatosIniciais } from '../dados/dadosContatos.js'
import { checklistInicial } from '../dados/dadosChecklist.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { normalizarTexto } from '../utilidades/datas.js'
import { useState } from 'react'

export default function BuscaGlobal() {
  const [termo, setTermo] = useState('')
  const [consultas] = useArmazenamentoLocal('cuidarMaisConsultas', consultasIniciais)
  const [medicamentos] = useArmazenamentoLocal('cuidarMaisMedicamentos', medicamentosIniciais)
  const [exames] = useArmazenamentoLocal('cuidarMaisExames', examesIniciais)
  const [documentos] = useArmazenamentoLocal('cuidarMaisDocumentos', documentosIniciais)
  const [eventos] = useArmazenamentoLocal('cuidarMaisEventosAgenda', [])
  const [notificacoes] = useArmazenamentoLocal('cuidarMaisNotificacoes', notificacoesIniciais)
  const [contatos] = useArmazenamentoLocal('cuidarMaisContatos', contatosIniciais)
  const [checklist] = useArmazenamentoLocal('cuidarMaisChecklist', checklistInicial)

  const itens = [
    ...consultas.map((item) => ({ tipo: 'Consulta', titulo: item.especialidade, texto: `${item.medico} ${item.local} ${item.data}`, caminho: `/consulta/${item.id}`, status: item.status })),
    ...medicamentos.map((item) => ({ tipo: 'Medicamento', titulo: item.nome, texto: `${item.horario} ${item.instrucao}`, caminho: '/medicamentos', status: item.status })),
    ...exames.map((item) => ({ tipo: 'Exame', titulo: item.titulo, texto: `${item.data} ${item.preparo}`, caminho: '/exames', status: item.status })),
    ...documentos.map((item) => ({ tipo: 'Documento', titulo: item.titulo, texto: `${item.origem} ${item.data}`, caminho: '/documentos', status: 'Arquivo' })),
    ...eventos.map((item) => ({ tipo: 'Evento', titulo: item.titulo, texto: `${item.data} ${item.horario} ${item.local}`, caminho: '/eventos', status: item.status })),
    ...notificacoes.map((item) => ({ tipo: 'Notificação', titulo: item.titulo, texto: `${item.descricao} ${item.horario}`, caminho: '/notificacoes', status: item.lida ? 'Lida' : 'Não lida' })),
    ...contatos.map((item) => ({ tipo: 'Contato', titulo: item.nome, texto: `${item.parentesco} ${item.telefone}`, caminho: '/contatos-de-confianca', status: 'Contato' })),
    ...checklist.map((item) => ({ tipo: 'Checklist', titulo: item.titulo, texto: `${item.categoria} ${item.horario || ''}`, caminho: '/checklist-do-dia', status: item.concluido ? 'Concluído' : 'Pendente' })),
  ]

  const termoNormalizado = normalizarTexto(termo)
  const resultados = termoNormalizado.length < 2 ? [] : itens.filter((item) => normalizarTexto(`${item.tipo} ${item.titulo} ${item.texto} ${item.status}`).includes(termoNormalizado))

  return (
    <div className="pagina">
      <Cartao>
        <label className="campo campo-busca-global">
          <span>Buscar no app</span>
          <div className="caixa-busca">
            <Search size={18} />
            <input value={termo} onChange={(e) => setTermo(e.target.value)} placeholder="Busque consultas, exames, remédios..." />
          </div>
        </label>
      </Cartao>

      {termoNormalizado.length < 2 ? <Cartao><EstadoVazio titulo="Digite para buscar" texto="Use pelo menos 2 letras para encontrar informações no app." /></Cartao> : null}
      {termoNormalizado.length >= 2 && !resultados.length ? <Cartao><EstadoVazio titulo="Nenhum resultado" texto="Tente buscar por outro termo." /></Cartao> : null}

      {resultados.map((item, index) => (
        <Link key={`${item.tipo}-${index}`} to={item.caminho}>
          <Cartao className="cartao-animado">
            <div className="item-lista">
              <Search />
              <div>
                <strong>{item.titulo}</strong>
                <span>{item.tipo} · {item.texto}</span>
              </div>
              <SeloStatus status={item.status} />
            </div>
          </Cartao>
        </Link>
      ))}
    </div>
  )
}
