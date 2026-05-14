import { useState } from 'react'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { examesIniciais } from '../dados/dadosExames.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { mostrarToast } from '../utilidades/toast.js'

function normalizar(texto) {
  return String(texto || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

export default function Exames() {
  const [aba, setAba] = useState('agendados')
  const [exames, setExames] = useArmazenamentoLocal('cuidarMaisExames', examesIniciais)

  const lista = exames.filter((exame) => {
    if (aba === 'todos') return true
    if (aba === 'concluídos') return normalizar(exame.status) === 'concluido'
    return normalizar(exame.status) !== 'concluido'
  })

  function alternarConclusao(id) {
    let mensagem = ''
    setExames((antigo) => antigo.map((exame) => {
      if (exame.id !== id) return exame
      const concluido = normalizar(exame.status) === 'concluido'
      const novoStatus = concluido ? 'Pendente' : 'Concluído'
      mensagem = novoStatus === 'Concluído' ? 'Exame marcado como concluído.' : 'Exame voltou para pendente.'
      return { ...exame, status: novoStatus }
    }))
    mostrarToast(mensagem || 'Exame atualizado.')
  }

  return (
    <div className="pagina">
      <div className="abas">{['agendados', 'concluídos', 'todos'].map((item) => <button key={item} className={aba === item ? 'ativo' : ''} onClick={() => setAba(item)}>{item}</button>)}</div>
      {lista.map((exame) => {
        const concluido = normalizar(exame.status) === 'concluido'
        return (
          <Cartao key={exame.id}>
            <div className="item-lista"><div><strong>{exame.titulo}</strong><span>{exame.data}</span><small>{exame.preparo}</small></div><SeloStatus status={exame.status} /></div>
            <Botao variante={concluido ? 'claro' : 'primario'} className="largura-total" onClick={() => alternarConclusao(exame.id)}>
              {concluido ? 'Desmarcar e voltar para pendente' : 'Marcar exame como concluído'}
            </Botao>
          </Cartao>
        )
      })}
      {!lista.length ? <Cartao><p>Nenhum exame encontrado nesta aba.</p></Cartao> : null}
      <Botao className="largura-total" onClick={() => mostrarToast('Você já está vendo a listagem de exames.', 'aviso')}>Ver todos os exames</Botao>
    </div>
  )
}
