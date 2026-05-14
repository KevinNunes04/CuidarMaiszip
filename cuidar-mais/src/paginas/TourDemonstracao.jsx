import { CalendarDays, HeartPulse, Pill, ShieldAlert, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'

const passos = [
  { titulo: 'Organize seus medicamentos', texto: 'Marque remédios como tomados e acompanhe pendências do dia.', Icone: Pill, caminho: '/medicamentos' },
  { titulo: 'Acompanhe sua agenda', texto: 'Crie eventos, veja consultas e navegue por meses e anos.', Icone: CalendarDays, caminho: '/agenda' },
  { titulo: 'Registre sua saúde', texto: 'Inclua pressão, glicemia, peso e batimentos manualmente.', Icone: HeartPulse, caminho: '/historico-saude' },
  { titulo: 'Use emergência quando precisar', texto: 'Tenha alergias, condições e contatos importantes à mão.', Icone: ShieldAlert, caminho: '/emergencia' },
]

export default function TourDemonstracao() {
  const [passo, setPasso] = useState(0)
  const atual = passos[passo]
  const Icone = atual.Icone

  return (
    <div className="pagina">
      <Cartao className="tour-card">
        <div className="icone-tour"><Sparkles /></div>
        <p className="subtexto">Passo {passo + 1} de {passos.length}</p>
        <div className="icone-tour grande"><Icone /></div>
        <h2>{atual.titulo}</h2>
        <p>{atual.texto}</p>
        <div className="indicadores-tour">
          {passos.map((_, index) => <span key={index} className={index === passo ? 'ativo' : ''} />)}
        </div>
        <div className="grade-dupla">
          <Botao variante="claro" onClick={() => setPasso((valor) => Math.max(0, valor - 1))}>Voltar</Botao>
          {passo < passos.length - 1 ? <Botao onClick={() => setPasso((valor) => valor + 1)}>Próximo</Botao> : <Link to="/"><Botao className="largura-total">Concluir</Botao></Link>}
        </div>
        <Link to={atual.caminho}><Botao variante="claro" className="largura-total">Abrir esta função</Botao></Link>
      </Cartao>
    </div>
  )
}
