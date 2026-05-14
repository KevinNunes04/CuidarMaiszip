const mensagemPadrao = 'Você tem informações não salvas. Deseja sair mesmo assim?'
let estadoAlteracoes = {
  ativo: false,
  mensagem: mensagemPadrao,
}

export function definirAlteracoesNaoSalvas(ativo, mensagem = mensagemPadrao) {
  estadoAlteracoes = {
    ativo: Boolean(ativo),
    mensagem: mensagem || mensagemPadrao,
  }
}

export function limparAlteracoesNaoSalvas() {
  estadoAlteracoes = {
    ativo: false,
    mensagem: mensagemPadrao,
  }
}

export function existeAlteracaoNaoSalva() {
  return Boolean(estadoAlteracoes.ativo)
}

export function confirmarSaidaComAlteracoes() {
  if (!estadoAlteracoes.ativo) return true
  if (typeof window === 'undefined') return true
  return window.confirm(estadoAlteracoes.mensagem)
}
