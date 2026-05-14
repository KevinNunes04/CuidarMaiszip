export function criarId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())
}

export function dataHojeISO() {
  const hoje = new Date()
  return paraDataISO(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())
}

export function paraDataISO(ano, mes, dia) {
  return `${ano}-${String(mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
}

export function formatarDataBR(dataISO) {
  if (!dataISO) return '-'
  const [ano, mes, dia] = dataISO.split('-').map(Number)
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(ano, mes - 1, dia))
}

export function formatarDataCompleta(dataISO) {
  if (!dataISO) return '-'
  const [ano, mes, dia] = dataISO.split('-').map(Number)
  return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(ano, mes - 1, dia))
}

export function normalizarTexto(texto) {
  return String(texto || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}
