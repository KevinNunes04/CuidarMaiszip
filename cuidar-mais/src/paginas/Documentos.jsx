import { Download, Eye, FileText } from 'lucide-react'
import Botao from '../componentes/Botao.jsx'
import Cartao from '../componentes/Cartao.jsx'
import { documentosIniciais } from '../dados/dadosDocumentos.js'

export default function Documentos() {
  return (
    <div className="pagina">
      {documentosIniciais.map((doc) => (
        <Cartao key={doc.id}>
          <div className="item-lista">
            <FileText />
            <div><strong>{doc.titulo}</strong><span>{doc.origem}</span><small>{doc.data}</small></div>
            <button className="botao-icone" aria-label="Ver documento" onClick={() => alert('Visualização simulada.')}><Eye size={18} /></button>
            <button className="botao-icone" aria-label="Baixar documento" onClick={() => alert('Download simulado.')}><Download size={18} /></button>
          </div>
        </Cartao>
      ))}
      <Botao className="largura-total" onClick={() => alert('Adicionar documento simulado.')}>+ Adicionar documento</Botao>
    </div>
  )
}
