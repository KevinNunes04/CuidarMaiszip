import { Copy, Phone, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'
import SeloStatus from '../componentes/SeloStatus.jsx'

export default function Emergencia({ usuario }) {
  const contatos = [
    ['Clínica Cuidar Mais', '(11) 1234-5678'],
    ['Hospital Vida', '(11) 9876-5432'],
    ['SAMU 192', '192'],
    ['Contato de confiança', usuario?.contatoEmergencia || 'Ana Paula Silva - (11) 99999-8888'],
  ]

  const dados = `Paciente: ${usuario?.nome}\nIdade: ${usuario?.idade}\nTipo sanguíneo: ${usuario?.tipoSanguineo || 'O+'}\nAlergias: ${usuario?.alergias}\nCondições: ${usuario?.condicoes}\nContato: ${usuario?.contatoEmergencia}`

  function copiarDados() {
    navigator.clipboard?.writeText(dados)
    alert('Dados de emergência copiados.')
  }

  return (
    <div className="pagina">
      <button className="botao-emergencia" onClick={() => alert('Emergência simulada. Ligue para 192 em caso real.')}><ShieldAlert /> EMERGÊNCIA</button>

      <Cartao className="cartao-emergencia-destaque">
        <div className="linha-entre">
          <div>
            <h2 className="dado-sensivel">{usuario?.nome}</h2>
            <p className="dado-sensivel">{usuario?.idade} anos · Tipo sanguíneo {usuario?.tipoSanguineo || 'O+'}</p>
          </div>
          <SeloStatus status="Atenção" />
        </div>
        <div className="grade-dupla">
          <div className="mini-card"><strong>Alergias</strong><span className="dado-sensivel">{usuario?.alergias}</span></div>
          <div className="mini-card"><strong>Condições</strong><span className="dado-sensivel">{usuario?.condicoes}</span></div>
        </div>
        <Botao variante="claro" className="largura-total" onClick={copiarDados}><Copy size={16} /> Copiar dados</Botao>
      </Cartao>

      {contatos.map(([nome, telefone]) => (
        <Cartao key={nome} className="cartao-animado">
          <div className="item-lista">
            <Phone />
            <div><strong>{nome}</strong><span className={nome === 'Contato de confiança' ? 'dado-sensivel' : ''}>{telefone}</span></div>
            <Botao variante="claro" onClick={() => alert(`Ligação simulada para ${telefone}`)}>Ligar</Botao>
          </div>
        </Cartao>
      ))}

      <Link to="/resumo-paciente"><Botao variante="claro" className="largura-total">Ver dados completos / imprimir</Botao></Link>
    </div>
  )
}
