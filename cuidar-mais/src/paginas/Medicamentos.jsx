import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { medicamentosIniciais } from '../dados/dadosMedicamentos.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { mostrarToast } from '../utilidades/toast.js'

export default function Medicamentos() {
  const [aba, setAba] = useState('hoje')
  const [medicamentos, setMedicamentos] = useArmazenamentoLocal('cuidarMaisMedicamentos', medicamentosIniciais)
  const lista = aba === 'todos' ? medicamentos : medicamentos.filter((item) => item.periodo === aba || item.periodo === 'todos')

  function alternarTomado(id) {
    let mensagem = ''
    setMedicamentos((antigo) => antigo.map((item) => {
      if (item.id !== id) return item
      const novoStatus = item.status === 'Tomado' ? 'Pendente' : 'Tomado'
      mensagem = novoStatus === 'Tomado' ? `${item.nome} marcado como tomado.` : `${item.nome} voltou para pendente.`
      return { ...item, status: novoStatus }
    }))
    mostrarToast(mensagem || 'Medicamento atualizado.')
  }

  return (
    <div className="pagina pagina-com-fab">
      <div className="abas">{['hoje', 'semana', 'todos'].map((item) => <button key={item} onClick={() => setAba(item)} className={aba === item ? 'ativo' : ''}>{item}</button>)}</div>

      {!lista.length ? <Cartao><EstadoVazio titulo="Nenhum medicamento" texto="Quando houver medicamentos nessa aba, eles aparecerão aqui." /></Cartao> : null}

      {lista.map((med) => {
        const estaTomado = med.status === 'Tomado'
        return (
          <Cartao key={med.id} className="cartao-medicamento">
            <div className="item-lista item-medicamento">
              <div><strong>{med.nome}</strong><span>{med.horario} · {med.instrucao}</span></div>
              <SeloStatus status={med.status} />
            </div>
            <Botao variante={estaTomado ? 'claro' : 'primario'} onClick={() => alternarTomado(med.id)} className="largura-total acao-medicamento">
              {estaTomado ? 'Desmarcar e voltar para pendente' : 'Marcar como tomado'}
            </Botao>
          </Cartao>
        )
      })}
      <Link to="/adicionar-medicamento"><Botao className="largura-total">+ Adicionar medicamento</Botao></Link>
      <Link to="/adicionar-medicamento" className="botao-flutuante" aria-label="Adicionar medicamento"><Plus size={22} /></Link>
    </div>
  )
}
