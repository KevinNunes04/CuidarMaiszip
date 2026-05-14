import { useNavigate } from 'react-router-dom'
import Botao from '../componentes/Botao.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import CampoTexto from '../componentes/CampoTexto.jsx'
import Cartao from '../componentes/Cartao.jsx'
import { medicamentosIniciais } from '../dados/dadosMedicamentos.js'
import { useArmazenamentoLocal } from '../gancho/useArmazenamentoLocal.js'
import { useAlteracoesNaoSalvas } from '../gancho/useAlteracoesNaoSalvas.js'
import { useState } from 'react'
import { mostrarToast } from '../utilidades/toast.js'

export default function AdicionarMedicamento() {
  const navegar = useNavigate()
  const [, setMedicamentos] = useArmazenamentoLocal('cuidarMaisMedicamentos', medicamentosIniciais)
  const [dados, setDados] = useState({ nome: '', dose: '', horario: '', instrucao: '', periodo: 'hoje' })
  const formularioAlterado = Boolean(dados.nome.trim() || dados.dose.trim() || dados.horario || dados.instrucao.trim())
  useAlteracoesNaoSalvas(formularioAlterado, 'Você começou a adicionar um medicamento. Deseja sair sem salvar?')
  const alterar = (campo, valor) => setDados((antigo) => ({ ...antigo, [campo]: valor }))

  function salvar(evento) {
    evento.preventDefault()
    setMedicamentos((lista) => [...lista, { id: String(Date.now()), nome: `${dados.nome} ${dados.dose}`, horario: dados.horario, instrucao: dados.instrucao, status: 'Pendente', periodo: dados.periodo }])
    mostrarToast('Medicamento salvo com sucesso.')
    navegar('/medicamentos')
  }

  return (
    <div className="pagina">
      <form onSubmit={salvar} className="cartao">
        <CampoEntrada rotulo="Nome do medicamento" value={dados.nome} onChange={(e) => alterar('nome', e.target.value)} required />
        <CampoEntrada rotulo="Dose" value={dados.dose} onChange={(e) => alterar('dose', e.target.value)} placeholder="Ex: 50mg" required />
        <CampoEntrada rotulo="Horário" type="time" value={dados.horario} onChange={(e) => alterar('horario', e.target.value)} required />
        <CampoTexto rotulo="Instruções" value={dados.instrucao} onChange={(e) => alterar('instrucao', e.target.value)} placeholder="Ex: tomar após o almoço" />
        <Botao tipo="submit" className="largura-total">Salvar medicamento</Botao>
      </form>
    </div>
  )
}
