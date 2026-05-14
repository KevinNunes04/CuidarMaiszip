import { useState } from 'react'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'
import { pagamentosIniciais } from '../dados/dadosPagamentos.js'

export default function Pagamentos() {
  const [aba, setAba] = useState('pendentes')
  const lista = aba === 'todos' ? pagamentosIniciais : pagamentosIniciais.filter((p) => p.status.toLowerCase() === aba.slice(0, -1))
  return (
    <div className="pagina">
      <div className="abas">{['pendentes', 'pagos', 'todos'].map((item) => <button key={item} className={aba === item ? 'ativo' : ''} onClick={() => setAba(item)}>{item}</button>)}</div>
      {(lista.length ? lista : pagamentosIniciais).map((pagamento) => (
        <Cartao key={pagamento.id}>
          <div className="item-lista"><div><strong>{pagamento.titulo}</strong><span>{pagamento.profissional}</span><small>{pagamento.data} · {pagamento.valor}</small></div><SeloStatus status={pagamento.status} /></div>
          <Botao variante="claro" className="largura-total" onClick={() => alert('Boleto simulado.')}>Ver boleto</Botao>
        </Cartao>
      ))}
      <Botao variante="claro" className="largura-total">Histórico de pagamentos</Botao>
    </div>
  )
}
