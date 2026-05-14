import { useState } from 'react'
import { Send, UserCircle } from 'lucide-react'
import Cartao from '../componentes/Cartao.jsx'
import { conversasIniciais } from '../dados/dadosMensagens.js'

export default function Mensagens() {
  const [conversas, setConversas] = useState(conversasIniciais)
  const [selecionada, setSelecionada] = useState(conversasIniciais[0].id)
  const [texto, setTexto] = useState('')
  const conversa = conversas.find((item) => item.id === selecionada)

  function enviar() {
    if (!texto.trim()) return
    setConversas((lista) => lista.map((item) => item.id === selecionada ? { ...item, mensagens: [...item.mensagens, { id: Date.now(), autor: 'eu', texto, horario: 'Agora' }] } : item))
    setTexto('')
  }

  return (
    <div className="pagina">
      <input className="busca" placeholder="Buscar conversas" />
      {conversas.map((item) => (
        <button key={item.id} className={`conversa ${item.id === selecionada ? 'ativa' : ''}`} onClick={() => setSelecionada(item.id)}>
          <UserCircle />
          <div><strong>{item.nome}</strong><span>{item.cargo}</span><small>{item.mensagens.at(-1)?.texto}</small></div>
          <span>{item.horario}</span>
        </button>
      ))}
      <Cartao>
        <h3>{conversa.nome}</h3>
        <div className="chat">
          {conversa.mensagens.map((msg) => <div key={msg.id} className={`bolha ${msg.autor === 'eu' ? 'minha' : ''}`}>{msg.texto}<small>{msg.horario}</small></div>)}
        </div>
        <div className="enviar-msg">
          <input value={texto} onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && enviar()} placeholder="Digite sua mensagem" />
          <button onClick={enviar} aria-label="Enviar mensagem"><Send size={18} /></button>
        </div>
      </Cartao>
    </div>
  )
}
