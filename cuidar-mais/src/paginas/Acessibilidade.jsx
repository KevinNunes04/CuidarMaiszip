import Cartao from '../componentes/Cartao.jsx'
import Alternador from '../componentes/Alternador.jsx'
import { useAcessibilidade } from '../gancho/useAcessibilidade.js'

export default function Acessibilidade() {
  const { acessibilidade, setAcessibilidade } = useAcessibilidade()
  const atualizar = (campo, valor) => setAcessibilidade((antigo) => ({ ...antigo, [campo]: valor }))

  const opcoesVisuais = [
    ['altoContraste', 'Alto contraste', 'Aumenta a diferença entre textos, botões e fundo.'],
    ['modoEscuro', 'Modo escuro', 'Reduz o brilho geral da interface.'],
    ['textosNegrito', 'Textos em negrito', 'Deixa rótulos e informações mais fortes.'],
    ['botoesMaiores', 'Botões maiores', 'Aumenta a área de toque dos botões.'],
    ['espacamentoMaior', 'Mais espaçamento', 'Deixa os cards mais respirados.'],
    ['modoSimples', 'Modo simples para idosos', 'Mostra uma versão mais direta das funções principais.'],
    ['focoVisivel', 'Foco visível no teclado', 'Destaca melhor o item selecionado.'],
    ['leitorTela', 'Leitor de tela simulado', 'Indica compatibilidade visual com leitura assistida.'],
  ]

  return (
    <div className="pagina pagina-acessibilidade">
      <Cartao className="cartao-opcoes-texto">
        <h3>Tamanho do texto</h3>
        <p>Escolha o tamanho mais confortável para leitura.</p>
        <div className="lista-tamanhos-texto">
          {[
            ['pequeno', 'Pequeno', 'A'],
            ['normal', 'Normal', 'A'],
            ['grande', 'Grande', 'A'],
            ['muitoGrande', 'Muito grande', 'A'],
          ].map(([valor, texto, letra]) => (
            <button key={valor} type="button" className={`opcao-acessibilidade ${acessibilidade.tamanhoTexto === valor ? 'ativa' : ''}`} onClick={() => atualizar('tamanhoTexto', valor)}>
              <span>{letra}</span>
              <strong>{texto}</strong>
            </button>
          ))}
        </div>
      </Cartao>

      <Cartao className="cartao-opcoes-visuais">
        <h3>Preferências visuais</h3>
        <div className="lista-preferencias-visuais">
          {opcoesVisuais.map(([campo, titulo, descricao]) => (
            <div className="linha-config linha-config-melhorada" key={campo}>
              <div>
                <span>{titulo}</span>
                <small>{descricao}</small>
              </div>
              <Alternador ativo={Boolean(acessibilidade[campo])} rotulo={titulo} aoAlternar={(valor) => atualizar(campo, valor)} />
            </div>
          ))}

          <label className="linha-config linha-config-melhorada linha-select-acessibilidade">
            <div>
              <span>Modo daltonismo</span>
              <small>Adapta a paleta de cores para diferentes tipos de visão.</small>
            </div>
            <select value={acessibilidade.daltonismo} onChange={(e) => atualizar('daltonismo', e.target.value)}>
              <option value="nenhum">Nenhum</option>
              <option value="protanopia">Protanopia</option>
              <option value="deuteranopia">Deuteranopia</option>
              <option value="tritanopia">Tritanopia</option>
              <option value="cinza">Escala de cinza</option>
            </select>
          </label>
        </div>
      </Cartao>
    </div>
  )
}
