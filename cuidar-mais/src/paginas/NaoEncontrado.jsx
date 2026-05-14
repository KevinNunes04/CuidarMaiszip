import { Link } from 'react-router-dom'
import Botao from '../componentes/Botao.jsx'

export default function NaoEncontrado() {
  return <main className="pagina-externa"><div className="cartao auth-card"><h1>Página não encontrada</h1><Link to="/"><Botao>Voltar ao início</Botao></Link></div></main>
}
