import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import Botao from '../componentes/Botao.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import CampoTexto from '../componentes/CampoTexto.jsx'
import Cartao from '../componentes/Cartao.jsx'
import EstadoVazio from '../componentes/EstadoVazio.jsx'
import { historicoSaudeInicial } from '../dados/dadosHistoricoSaude.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { useAlteracoesNaoSalvas } from '../gancho/useAlteracoesNaoSalvas.js'
import { criarId, dataHojeISO, formatarDataBR } from '../utilidades/datas.js'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

const configuracoes = {
  pressao: {
    nome: 'Pressão', unidade: 'mmHg', descricao: 'Acompanhe a pressão arterial registrada nos últimos dias.', chave: 'sistolica', secundaria: 'diastolica', rotulo: 'Sistólica', rotuloSecundario: 'Diastólica', cor: 'var(--verde-principal)', cor2: 'var(--verde-medio)',
  },
  glicemia: { nome: 'Glicemia', unidade: 'mg/dL', descricao: 'Controle visual dos níveis de glicemia.', chave: 'valor', rotulo: 'Glicemia', cor: 'var(--laranja)' },
  peso: { nome: 'Peso', unidade: 'kg', descricao: 'Evolução do peso corporal.', chave: 'valor', rotulo: 'Peso', cor: 'var(--azul)' },
  batimentos: { nome: 'Batimentos', unidade: 'bpm', descricao: 'Frequência cardíaca registrada.', chave: 'valor', rotulo: 'Batimentos', cor: 'var(--vermelho)' },
}

const abas = Object.keys(configuracoes)

export default function HistoricoSaude() {
  const [abaAtiva, setAbaAtiva] = useState('pressao')
  const [historico, setHistorico] = useArmazenamentoLocal('cuidarMaisHistoricoSaude', historicoSaudeInicial)
  const [form, setForm] = useState({ data: dataHojeISO(), valor: '', sistolica: '', diastolica: '', observacao: '' })
  const config = configuracoes[abaAtiva]
  const registros = (historico[abaAtiva] || []).slice().sort((a, b) => a.data.localeCompare(b.data))
  const ultimos = registros.slice(-7)

  const dadosGrafico = ultimos.map((item) => ({
    ...item,
    dia: formatarDataBR(item.data).slice(0, 5),
  }))

  const media = useMemo(() => {
    if (!registros.length) return '-'
    if (abaAtiva === 'pressao') {
      const sistolica = Math.round(registros.reduce((soma, item) => soma + Number(item.sistolica || 0), 0) / registros.length)
      const diastolica = Math.round(registros.reduce((soma, item) => soma + Number(item.diastolica || 0), 0) / registros.length)
      return `${sistolica}/${diastolica} ${config.unidade}`
    }
    const valor = registros.reduce((soma, item) => soma + Number(item.valor || 0), 0) / registros.length
    return `${abaAtiva === 'peso' ? valor.toFixed(1).replace('.', ',') : Math.round(valor)} ${config.unidade}`
  }, [registros, abaAtiva, config.unidade])

  const maiorValor = useMemo(() => {
    const valores = ultimos.flatMap((item) => config.secundaria ? [Number(item[config.chave] || 0), Number(item[config.secundaria] || 0)] : [Number(item[config.chave] || 0)])
    return Math.max(10, ...valores)
  }, [ultimos, config])

  function alterar(campo, valor) {
    setForm((atual) => ({ ...atual, [campo]: valor }))
  }

  function salvar(e) {
    e.preventDefault()
    const novo = abaAtiva === 'pressao'
      ? { id: criarId(), data: form.data, sistolica: Number(form.sistolica), diastolica: Number(form.diastolica), observacao: form.observacao }
      : { id: criarId(), data: form.data, valor: Number(form.valor), observacao: form.observacao }

    const invalido = abaAtiva === 'pressao' ? (!novo.sistolica || !novo.diastolica) : !novo.valor
    if (!novo.data || invalido) {
      mostrarToast('Preencha os valores do registro de saúde.', 'aviso')
      return
    }

    setHistorico((atual) => ({ ...atual, [abaAtiva]: [...(atual[abaAtiva] || []), novo] }))
    setForm({ data: dataHojeISO(), valor: '', sistolica: '', diastolica: '', observacao: '' })
    mostrarToast('Registro de saúde salvo.')
  }

  function remover(id) {
    if (!confirmarAcao('Deseja remover este registro de saúde?')) return
    setHistorico((atual) => ({ ...atual, [abaAtiva]: (atual[abaAtiva] || []).filter((item) => item.id !== id) }))
    mostrarToast('Registro removido.', 'aviso')
  }

  return (
    <div className="pagina pagina-com-fab">
      <div className="abas abas-quatro">
        {abas.map((aba) => (
          <button type="button" key={aba} className={abaAtiva === aba ? 'ativo' : ''} onClick={() => setAbaAtiva(aba)} aria-pressed={abaAtiva === aba}>
            {configuracoes[aba].nome}
          </button>
        ))}
      </div>

      <Cartao>
        <div className="linha-entre linha-historico">
          <div>
            <h3>{config.nome}</h3>
            <p>{config.descricao}</p>
          </div>
          <span className="selo selo-confirmada">Média: {media}</span>
        </div>

        {ultimos.length ? (
          <div className="grafico">
            <ResponsiveContainer width="100%" height={190}>
              <LineChart data={dadosGrafico} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="dia" fontSize={10} />
                <YAxis fontSize={10} domain={[0, Math.ceil(maiorValor + maiorValor * 0.18)]} />
                <Tooltip formatter={(valor, nome) => [`${valor} ${config.unidade}`, nome === config.secundaria ? config.rotuloSecundario : config.rotulo]} />
                <Line type="monotone" dataKey={config.chave} stroke={config.cor} strokeWidth={3} dot />
                {config.secundaria ? <Line type="monotone" dataKey={config.secundaria} stroke={config.cor2} strokeWidth={3} dot /> : null}
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : <EstadoVazio titulo="Sem registros" texto="Adicione um registro para visualizar o gráfico." />}
      </Cartao>

      <Cartao id="formulario-registro-saude">
        <h3>Registro manual de saúde</h3>
        <form className="formulario-evento" onSubmit={salvar}>
          <CampoEntrada rotulo="Data" type="date" value={form.data} onChange={(e) => alterar('data', e.target.value)} required />
          {abaAtiva === 'pressao' ? (
            <div className="grade-dupla">
              <CampoEntrada rotulo="Sistólica" type="number" value={form.sistolica} onChange={(e) => alterar('sistolica', e.target.value)} placeholder="120" required />
              <CampoEntrada rotulo="Diastólica" type="number" value={form.diastolica} onChange={(e) => alterar('diastolica', e.target.value)} placeholder="80" required />
            </div>
          ) : <CampoEntrada rotulo={`Valor em ${config.unidade}`} type="number" step="0.1" value={form.valor} onChange={(e) => alterar('valor', e.target.value)} required />}
          <CampoTexto rotulo="Observação" value={form.observacao} onChange={(e) => alterar('observacao', e.target.value)} placeholder="Ex: em jejum, após almoço, antes do remédio..." />
          <Botao tipo="submit" className="largura-total">Salvar registro</Botao>
        </form>
      </Cartao>

      <Cartao>
        <h3>Registros recentes</h3>
        {!registros.length ? <EstadoVazio titulo="Nenhum registro" texto="Os registros adicionados aparecem aqui." /> : null}
        <div className="lista-registros-saude">
          {registros.slice().reverse().map((item) => (
            <div className="registro-saude" key={item.id}>
              <strong>{formatarDataBR(item.data)}</strong>
              <span>
                {config.secundaria ? `${item[config.chave]}/${item[config.secundaria]} ${config.unidade}` : `${item[config.chave]} ${config.unidade}`}
              </span>
              <button className="botao-mini-perigo" onClick={() => remover(item.id)}>Remover</button>
              {item.observacao ? <small>{item.observacao}</small> : null}
            </div>
          ))}
        </div>
      </Cartao>
      <a href="#formulario-registro-saude" className="botao-flutuante" aria-label="Adicionar registro de saúde"><Plus size={22} /></a>
    </div>
  )
}
