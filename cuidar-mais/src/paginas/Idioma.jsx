import { Languages } from 'lucide-react'
import Cartao from '../componentes/Cartao.jsx'
import Botao from '../componentes/Botao.jsx'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { mostrarToast } from '../utilidades/toast.js'

const opcoes = [
  { valor: 'pt-BR', nome: 'Português', descricao: 'Idioma principal do aplicativo.' },
]

export default function Idioma() {
  const [idioma, setIdioma] = useArmazenamentoLocal('cuidarMaisIdioma', 'pt-BR')

  function selecionar(valor) {
    setIdioma(valor)
    mostrarToast('Idioma definido como Português.')
  }

  return (
    <div className="pagina pagina-idioma">
      <Cartao>
        <h3>Selecionar idioma</h3>
        <div className="lista-tamanhos-texto">
          {opcoes.map((opcao) => (
            <button
              key={opcao.valor}
              type="button"
              className={`opcao-acessibilidade ${idioma === opcao.valor ? 'ativa' : ''}`}
              onClick={() => selecionar(opcao.valor)}
            >
              <div className="item-lista">
                <Languages size={18} />
                <div>
                  <strong>{opcao.nome}</strong>
                  <small>{opcao.descricao}</small>
                </div>
                {idioma === opcao.valor ? <Botao variante="claro">Selecionado</Botao> : null}
              </div>
            </button>
          ))}
        </div>
      </Cartao>
    </div>
  )
}
