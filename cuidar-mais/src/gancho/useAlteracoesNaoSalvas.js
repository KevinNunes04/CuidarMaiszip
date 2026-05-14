import { useEffect } from 'react'
import { definirAlteracoesNaoSalvas, limparAlteracoesNaoSalvas } from '../utilidades/navegacaoSegura.js'

const mensagemPadrao = 'Você tem informações não salvas. Deseja sair mesmo assim?'

export function useAlteracoesNaoSalvas(ativo, mensagem = mensagemPadrao) {
  useEffect(() => {
    definirAlteracoesNaoSalvas(ativo, mensagem)

    function avisarAntesDeFechar(evento) {
      if (!ativo) return
      evento.preventDefault()
      evento.returnValue = ''
    }

    window.addEventListener('beforeunload', avisarAntesDeFechar)

    return () => {
      limparAlteracoesNaoSalvas()
      window.removeEventListener('beforeunload', avisarAntesDeFechar)
    }
  }, [ativo, mensagem])
}
