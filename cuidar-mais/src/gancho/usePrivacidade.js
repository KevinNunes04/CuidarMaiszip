import { useEffect } from 'react'
import { useArmazenamentoLocal } from './useArmazenamentoLocal.js'

export const privacidadeInicial = {
  ocultarInfosSensiveis: false,
  exigirPin: false,
  pin: '',
  ocultarDetalhesNotificacoes: false,
  permitirAlertasContatos: true,
  permitirAgendaContatos: false,
  permitirMedicamentosContatos: false,
}

export function usePrivacidade() {
  const [privacidade, setPrivacidade] = useArmazenamentoLocal('cuidarMaisPrivacidade', privacidadeInicial)

  useEffect(() => {
    const classes = document.documentElement.classList
    classes.toggle('ocultar-infos-sensiveis', Boolean(privacidade.ocultarInfosSensiveis))
    classes.toggle('ocultar-detalhes-notificacoes', Boolean(privacidade.ocultarDetalhesNotificacoes))

    if (!privacidade.exigirPin || !privacidade.pin) {
      sessionStorage.removeItem('cuidarMaisPinLiberado')
    }
  }, [privacidade])

  return { privacidade: { ...privacidadeInicial, ...privacidade }, setPrivacidade }
}
