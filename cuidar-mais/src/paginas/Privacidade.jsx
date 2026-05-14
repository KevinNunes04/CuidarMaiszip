import { EyeOff, KeyRound, Shield, Smartphone, Download, RefreshCcw, Trash2 } from 'lucide-react'
import Cartao from '../componentes/Cartao.jsx'
import Alternador from '../componentes/Alternador.jsx'
import Botao from '../componentes/Botao.jsx'
import CampoEntrada from '../componentes/CampoEntrada.jsx'
import { usePrivacidade } from '../gancho/usePrivacidade.js'
import { useEffect, useState } from 'react'
import { confirmarAcao, mostrarToast } from '../utilidades/toast.js'

export default function Privacidade() {
  const { privacidade, setPrivacidade } = usePrivacidade()
  const [pinDigitado, setPinDigitado] = useState(privacidade.pin || '')

  useEffect(() => {
    setPinDigitado(privacidade.pin || '')
  }, [privacidade.pin])

  function atualizar(campo, valor) {
    setPrivacidade((atual) => ({ ...atual, [campo]: valor }))
  }

  function salvarPin() {
    const pin = String(pinDigitado || '').trim()
    if (pin && pin.length < 4) {
      mostrarToast('Use um PIN com pelo menos 4 números.', 'aviso')
      return
    }
    atualizar('pin', pin)
    atualizar('exigirPin', Boolean(pin))
    mostrarToast(pin ? 'PIN de privacidade salvo.' : 'PIN removido.', pin ? 'sucesso' : 'aviso')
  }

  function exportarDados() {
    const dados = {}
    for (let i = 0; i < localStorage.length; i += 1) {
      const chave = localStorage.key(i)
      if (chave && chave.startsWith('cuidarMais')) {
        dados[chave] = localStorage.getItem(chave)
      }
    }
    const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'cuidar-mais-dados-locais.json'
    link.click()
    URL.revokeObjectURL(url)
    mostrarToast('Dados locais exportados.')
  }

  function limparDados() {
    if (!confirmarAcao('Deseja limpar os dados locais salvos neste navegador?')) return
    Object.keys(localStorage).forEach((chave) => {
      if (chave.startsWith('cuidarMais') && chave !== 'cuidarMaisAcessibilidade') {
        localStorage.removeItem(chave)
      }
    })
    mostrarToast('Dados locais removidos.', 'aviso')
  }

  function restaurarDemo() {
    if (!confirmarAcao('Deseja restaurar os dados iniciais?')) return
    ;['cuidarMaisContatos', 'cuidarMaisChecklist', 'cuidarMaisEventos', 'cuidarMaisNotificacoes'].forEach((chave) => localStorage.removeItem(chave))
    mostrarToast('Dados iniciais restaurados após recarregar a aplicação.')
  }

  return (
    <div className="pagina pagina-privacidade">
      <Cartao>
        <h3>Proteção visual</h3>
        <div className="lista-preferencias-visuais">
          <div className="linha-config linha-config-melhorada">
            <EyeOff size={18} />
            <div>
              <span>Ocultar informações sensíveis</span>
              <small>Esconde CPF, telefone e dados médicos em telas públicas.</small>
            </div>
            <Alternador ativo={Boolean(privacidade.ocultarInfosSensiveis)} rotulo="Ocultar informações sensíveis" aoAlternar={(valor) => atualizar('ocultarInfosSensiveis', valor)} />
          </div>
          <div className="linha-config linha-config-melhorada">
            <Smartphone size={18} />
            <div>
              <span>Ocultar detalhes nas notificações</span>
              <small>Mostra lembretes mais discretos na área de notificações.</small>
            </div>
            <Alternador ativo={Boolean(privacidade.ocultarDetalhesNotificacoes)} rotulo="Ocultar detalhes nas notificações" aoAlternar={(valor) => atualizar('ocultarDetalhesNotificacoes', valor)} />
          </div>
        </div>
      </Cartao>

      <Cartao>
        <h3>PIN de privacidade</h3>
        <p className="subtexto">Você pode proteger áreas sensíveis com um PIN simples.</p>
        <div className="grade-dupla grade-privacidade-pin">
          <CampoEntrada rotulo="PIN" tipo="password" placeholder="Ex: 1234" value={pinDigitado} onChange={(e) => setPinDigitado(e.target.value.replace(/\D/g, '').slice(0, 6))} />
          <div className="bloco-pin-acao">
            <div className="linha-config linha-config-melhorada sem-borda">
              <KeyRound size={18} />
              <div>
                <span>Exigir PIN</span>
                <small>Solicitar PIN em áreas sensíveis.</small>
              </div>
              <Alternador ativo={Boolean(privacidade.exigirPin && privacidade.pin)} rotulo="Exigir PIN" aoAlternar={(valor) => atualizar('exigirPin', valor && Boolean(privacidade.pin))} />
            </div>
            <Botao className="largura-total" onClick={salvarPin}>Salvar PIN</Botao>
          </div>
        </div>
      </Cartao>

      <Cartao>
        <h3>Permissões para contatos</h3>
        <div className="lista-preferencias-visuais">
          <div className="linha-config linha-config-melhorada">
            <Shield size={18} />
            <div>
              <span>Receber alertas importantes</span>
              <small>Permite avisos simulados para contatos de confiança.</small>
            </div>
            <Alternador ativo={Boolean(privacidade.permitirAlertasContatos)} rotulo="Permitir alertas para contatos" aoAlternar={(valor) => atualizar('permitirAlertasContatos', valor)} />
          </div>
          <div className="linha-config linha-config-melhorada">
            <Shield size={18} />
            <div>
              <span>Compartilhar agenda</span>
              <small>Permite que contatos visualizem eventos e consultas.</small>
            </div>
            <Alternador ativo={Boolean(privacidade.permitirAgendaContatos)} rotulo="Compartilhar agenda" aoAlternar={(valor) => atualizar('permitirAgendaContatos', valor)} />
          </div>
          <div className="linha-config linha-config-melhorada">
            <Shield size={18} />
            <div>
              <span>Compartilhar medicamentos</span>
              <small>Permite que contatos visualizem a rotina de medicamentos.</small>
            </div>
            <Alternador ativo={Boolean(privacidade.permitirMedicamentosContatos)} rotulo="Compartilhar medicamentos" aoAlternar={(valor) => atualizar('permitirMedicamentosContatos', valor)} />
          </div>
        </div>
      </Cartao>

      <Cartao>
        <h3>Dados locais</h3>
        <div className="grade-dupla grade-acoes-privacidade">
          <Botao variante="claro" onClick={exportarDados}><Download size={16} /> Exportar meus dados</Botao>
          <Botao variante="claro" onClick={restaurarDemo}><RefreshCcw size={16} /> Restaurar dados iniciais</Botao>
        </div>
        <Botao variante="perigo" className="largura-total margem-topo" onClick={limparDados}><Trash2 size={16} /> Limpar dados locais</Botao>
      </Cartao>
    </div>
  )
}
