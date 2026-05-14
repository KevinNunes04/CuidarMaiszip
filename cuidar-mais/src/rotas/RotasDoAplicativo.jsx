import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useAutenticacao } from '../gancho/useAutenticacao.js'
import { useAcessibilidade } from '../gancho/useAcessibilidade.js'
import { usePrivacidade } from '../gancho/usePrivacidade.js'
import LayoutAplicativo from '../layout/LayoutAplicativo.jsx'
import Login from '../paginas/Login.jsx'
import Cadastro from '../paginas/Cadastro.jsx'
import RecuperarSenha from '../paginas/RecuperarSenha.jsx'
import TelaInicial from '../paginas/TelaInicial.jsx'
import Agenda from '../paginas/Agenda.jsx'
import Mensagens from '../paginas/Mensagens.jsx'
import Perfil from '../paginas/Perfil.jsx'
import Medicamentos from '../paginas/Medicamentos.jsx'
import Exames from '../paginas/Exames.jsx'
import Documentos from '../paginas/Documentos.jsx'
import Pagamentos from '../paginas/Pagamentos.jsx'
import Configuracoes from '../paginas/Configuracoes.jsx'
import Acessibilidade from '../paginas/Acessibilidade.jsx'
import Emergencia from '../paginas/Emergencia.jsx'
import ContatosConfianca from '../paginas/ContatosConfianca.jsx'
import HistoricoSaude from '../paginas/HistoricoSaude.jsx'
import Suporte from '../paginas/Suporte.jsx'
import Notificacoes from '../paginas/Notificacoes.jsx'
import DetalhesConsulta from '../paginas/DetalhesConsulta.jsx'
import AdicionarMedicamento from '../paginas/AdicionarMedicamento.jsx'
import NaoEncontrado from '../paginas/NaoEncontrado.jsx'
import Eventos from '../paginas/Eventos.jsx'
import ChecklistDia from '../paginas/ChecklistDia.jsx'
import LinhaDoTempo from '../paginas/LinhaDoTempo.jsx'
import BuscaGlobal from '../paginas/BuscaGlobal.jsx'
import ResumoPaciente from '../paginas/ResumoPaciente.jsx'
import TourDemonstracao from '../paginas/TourDemonstracao.jsx'
import ResumoHoje from '../paginas/ResumoHoje.jsx'
import ResumoCategoria from '../paginas/ResumoCategoria.jsx'
import Privacidade from '../paginas/Privacidade.jsx'
import Seguranca from '../paginas/Seguranca.jsx'
import Idioma from '../paginas/Idioma.jsx'

function RotaPrivada({ sessao, children }) {
  return sessao ? children : <Navigate to="/login" replace />
}

const rotasSensiveis = ['/perfil', '/documentos', '/historico-saude', '/emergencia', '/resumo-paciente', '/privacidade', '/seguranca']

function GuardiaoPrivacidade({ children, sessao }) {
  const { privacidade } = usePrivacidade()
  const localizacao = useLocation()
  const navegar = useNavigate()
  const [liberado, setLiberado] = useState(true)

  useEffect(() => {
    if (!sessao) {
      setLiberado(true)
      return
    }

    const exigePin = Boolean(privacidade.exigirPin && privacidade.pin)
    const rotaSensivel = rotasSensiveis.some((rota) => localizacao.pathname.startsWith(rota))

    if (!exigePin || !rotaSensivel) {
      setLiberado(true)
      return
    }

    if (sessionStorage.getItem('cuidarMaisPinLiberado') === 'ok') {
      setLiberado(true)
      return
    }

    if (sessionStorage.getItem('cuidarMaisPinPromptAtivo') === '1') return

    sessionStorage.setItem('cuidarMaisPinPromptAtivo', '1')
    setLiberado(false)
    const digitado = window.prompt('Digite seu PIN de privacidade para acessar esta área:') || ''
    sessionStorage.removeItem('cuidarMaisPinPromptAtivo')

    if (digitado === privacidade.pin) {
      sessionStorage.setItem('cuidarMaisPinLiberado', 'ok')
      setLiberado(true)
      return
    }

    window.alert('PIN incorreto. Você foi redirecionada para a tela inicial.')
    sessionStorage.removeItem('cuidarMaisPinLiberado')
    navegar('/', { replace: true })
  }, [localizacao.pathname, navegar, privacidade.exigirPin, privacidade.pin, sessao])

  if (!liberado) return null
  return children
}

function PaginaInterna({ children, titulo, sessao }) {
  return (
    <RotaPrivada sessao={sessao}>
      <GuardiaoPrivacidade sessao={sessao}><LayoutAplicativo usuario={sessao} titulo={titulo}>{children}</LayoutAplicativo></GuardiaoPrivacidade>
    </RotaPrivada>
  )
}

export default function RotasDoAplicativo() {
  const auth = useAutenticacao()
  useAcessibilidade()

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login auth={auth} />} />
        <Route path="/cadastro" element={<Cadastro auth={auth} />} />
        <Route path="/recuperar-senha" element={<RecuperarSenha auth={auth} />} />
        <Route path="/" element={<PaginaInterna sessao={auth.sessao}><TelaInicial usuario={auth.sessao} /></PaginaInterna>} />
        <Route path="/agenda" element={<PaginaInterna sessao={auth.sessao} titulo="Agenda"><Agenda /></PaginaInterna>} />
        <Route path="/mensagens" element={<PaginaInterna sessao={auth.sessao} titulo="Mensagens"><Mensagens /></PaginaInterna>} />
        <Route path="/perfil" element={<PaginaInterna sessao={auth.sessao} titulo="Perfil"><Perfil auth={auth} /></PaginaInterna>} />
        <Route path="/medicamentos" element={<PaginaInterna sessao={auth.sessao} titulo="Medicamentos"><Medicamentos /></PaginaInterna>} />
        <Route path="/exames" element={<PaginaInterna sessao={auth.sessao} titulo="Exames"><Exames /></PaginaInterna>} />
        <Route path="/documentos" element={<PaginaInterna sessao={auth.sessao} titulo="Documentos"><Documentos /></PaginaInterna>} />
        <Route path="/pagamentos" element={<PaginaInterna sessao={auth.sessao} titulo="Pagamentos"><Pagamentos /></PaginaInterna>} />
        <Route path="/configuracoes" element={<PaginaInterna sessao={auth.sessao} titulo="Configurações"><Configuracoes sair={auth.sair} /></PaginaInterna>} />
        <Route path="/acessibilidade" element={<PaginaInterna sessao={auth.sessao} titulo="Acessibilidade"><Acessibilidade /></PaginaInterna>} />
        <Route path="/privacidade" element={<PaginaInterna sessao={auth.sessao} titulo="Privacidade"><Privacidade /></PaginaInterna>} />
        <Route path="/seguranca" element={<PaginaInterna sessao={auth.sessao} titulo="Segurança"><Seguranca auth={auth} /></PaginaInterna>} />
        <Route path="/idioma" element={<PaginaInterna sessao={auth.sessao} titulo="Idioma"><Idioma /></PaginaInterna>} />
        <Route path="/emergencia" element={<PaginaInterna sessao={auth.sessao} titulo="Emergência"><Emergencia usuario={auth.sessao} /></PaginaInterna>} />
        <Route path="/contatos-de-confianca" element={<PaginaInterna sessao={auth.sessao} titulo="Contatos de Confiança"><ContatosConfianca /></PaginaInterna>} />
        <Route path="/historico-saude" element={<PaginaInterna sessao={auth.sessao} titulo="Histórico de Saúde"><HistoricoSaude /></PaginaInterna>} />
        <Route path="/suporte" element={<PaginaInterna sessao={auth.sessao} titulo="Suporte"><Suporte /></PaginaInterna>} />
        <Route path="/notificacoes" element={<PaginaInterna sessao={auth.sessao} titulo="Notificações"><Notificacoes /></PaginaInterna>} />
        <Route path="/consulta/:id" element={<PaginaInterna sessao={auth.sessao} titulo="Detalhes da Consulta"><DetalhesConsulta /></PaginaInterna>} />
        <Route path="/adicionar-medicamento" element={<PaginaInterna sessao={auth.sessao} titulo="Adicionar Medicamento"><AdicionarMedicamento /></PaginaInterna>} />

        <Route path="/eventos" element={<PaginaInterna sessao={auth.sessao} titulo="Todos os Eventos"><Eventos /></PaginaInterna>} />
        <Route path="/resumo-de-hoje" element={<PaginaInterna sessao={auth.sessao} titulo="Resumo de Hoje"><ResumoHoje /></PaginaInterna>} />
        <Route path="/resumo/:tipo" element={<PaginaInterna sessao={auth.sessao} titulo="Detalhes do Resumo"><ResumoCategoria /></PaginaInterna>} />
        <Route path="/checklist-do-dia" element={<PaginaInterna sessao={auth.sessao} titulo="Checklist do Dia"><ChecklistDia /></PaginaInterna>} />
        <Route path="/linha-do-tempo" element={<PaginaInterna sessao={auth.sessao} titulo="Linha do Tempo"><LinhaDoTempo /></PaginaInterna>} />
        <Route path="/busca" element={<PaginaInterna sessao={auth.sessao} titulo="Busca Global"><BuscaGlobal /></PaginaInterna>} />
        <Route path="/resumo-paciente" element={<PaginaInterna sessao={auth.sessao} titulo="Resumo do Paciente"><ResumoPaciente usuario={auth.sessao} /></PaginaInterna>} />
        <Route path="/tour" element={<PaginaInterna sessao={auth.sessao} titulo="Tour de Demonstração"><TourDemonstracao /></PaginaInterna>} />
        <Route path="*" element={<NaoEncontrado />} />
      </Routes>
    </BrowserRouter>
  )
}
