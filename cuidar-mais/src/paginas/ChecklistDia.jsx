import { CheckCircle2, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import Botao from '../componentes/Botao.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import Cartao from '../componentes/Cartao.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { checklistInicial } from '../dados/dadosChecklist.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { useAlteracoesNaoSalvas } from '../gancho/useAlteracoesNaoSalvas.js'
import { criarId, formatarDataCompleta, dataHojeISO } from '../utilidades/datas.js'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

export default function ChecklistDia() {
  const [itens, setItens] = useArmazenamentoLocal('cuidarMaisChecklist', checklistInicial)
  const [novo, setNovo] = useState({ titulo: '', categoria: 'Saúde', horario: '' })
  const formularioAlterado = Boolean(novo.titulo.trim() || novo.horario || novo.categoria !== 'Saúde')
  useAlteracoesNaoSalvas(formularioAlterado, 'Você começou a adicionar uma tarefa. Deseja sair sem salvar?')

  const concluidos = itens.filter((item) => item.concluido).length
  const percentual = itens.length ? Math.round((concluidos / itens.length) * 100) : 0

  function alterar(campo, valor) {
    setNovo((atual) => ({ ...atual, [campo]: valor }))
  }

  function adicionar(e) {
    e.preventDefault()
    if (!novo.titulo.trim()) {
      mostrarToast('Digite o nome da tarefa.', 'aviso')
      return
    }
    setItens((lista) => [...lista, { ...novo, id: criarId(), concluido: false }])
    setNovo({ titulo: '', categoria: 'Saúde', horario: '' })
    mostrarToast('Tarefa adicionada ao checklist.')
  }

  function alternar(id) {
    let mensagem = ''
    setItens((lista) => lista.map((item) => {
      if (item.id !== id) return item
      mensagem = item.concluido ? 'Tarefa voltou para pendente.' : 'Tarefa concluída.'
      return { ...item, concluido: !item.concluido }
    }))
    mostrarToast(mensagem || 'Checklist atualizado.')
  }

  function remover(id) {
    if (!confirmarAcao('Deseja remover esta tarefa do checklist?')) return
    setItens((lista) => lista.filter((item) => item.id !== id))
    mostrarToast('Tarefa removida.', 'aviso')
  }

  return (
    <div className="pagina pagina-checklist pagina-com-fab">
      <Cartao className="cartao-status-dia cartao-checklist-resumo">
        <div className="linha-entre">
          <div>
            <h3>Checklist do dia</h3>
            <p>{formatarDataCompleta(dataHojeISO())}</p>
          </div>
          <div className="progresso-circular">{percentual}%</div>
        </div>
      </Cartao>

      {!itens.length ? <Cartao><EstadoVazio titulo="Checklist vazio" texto="Adicione tarefas para organizar o cuidado diário." /></Cartao> : null}

      <div className="lista-checklist">
        {itens.map((item) => (
          <Cartao key={item.id} className={`cartao-animado cartao-checklist-item ${item.concluido ? 'concluido' : ''}`}>
            <div className="checklist-linha">
              <button className={`check-redondo ${item.concluido ? 'ativo' : ''}`} onClick={() => alternar(item.id)} aria-label="Alternar tarefa">
                <CheckCircle2 size={18} />
              </button>
              <div className="checklist-texto">
                <strong>{item.titulo}</strong>
                <span>{item.horario || 'Sem horário'} · {item.categoria}</span>
              </div>
              <SeloStatus status={item.concluido ? 'Concluído' : 'Pendente'} />
            </div>
            <div className="checklist-acoes">
              <Botao variante="perigo" className="botao-remover-compacto" onClick={() => remover(item.id)}>
                <Trash2 size={15} /> Remover
              </Botao>
            </div>
          </Cartao>
        ))}
      </div>

      <Cartao className="cartao-formulario-checklist" id="formulario-checklist">
        <h3>Adicionar tarefa</h3>
        <form className="formulario-evento formulario-checklist" onSubmit={adicionar}>
          <CampoEntrada rotulo="Tarefa" value={novo.titulo} onChange={(e) => alterar('titulo', e.target.value)} placeholder="Ex: Medir pressão" />
          <div className="grade-dupla grade-formulario-checklist">
            <CampoEntrada rotulo="Categoria" value={novo.categoria} onChange={(e) => alterar('categoria', e.target.value)} />
            <CampoEntrada rotulo="Horário" type="time" value={novo.horario} onChange={(e) => alterar('horario', e.target.value)} />
          </div>
          <Botao tipo="submit" className="largura-total botao-adicionar-checklist"><Plus size={16} /> Adicionar</Botao>
        </form>
      </Cartao>
      <a href="#formulario-checklist" className="botao-flutuante" aria-label="Adicionar tarefa"><Plus size={22} /></a>
    </div>
  )
}
