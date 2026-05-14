export function mostrarToast(mensagem, tipo = 'sucesso') {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('cuidarMaisToast', { detail: { mensagem, tipo } }))
}

export function confirmarAcao(mensagem) {
  if (typeof window === 'undefined') return true
  return window.confirm(mensagem)
}
