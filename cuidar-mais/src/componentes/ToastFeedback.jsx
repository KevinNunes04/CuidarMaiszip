import { CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { useEffect, useState } from 'react'

const icones = {
  sucesso: CheckCircle2,
  erro: XCircle,
  aviso: Info,
}

export default function ToastFeedback() {
  const [toast, setToast] = useState(null)

  useEffect(() => {
    let temporizador
    function receber(evento) {
      setToast(evento.detail)
      clearTimeout(temporizador)
      temporizador = setTimeout(() => setToast(null), 2600)
    }

    window.addEventListener('cuidarMaisToast', receber)
    return () => {
      clearTimeout(temporizador)
      window.removeEventListener('cuidarMaisToast', receber)
    }
  }, [])

  if (!toast) return null
  const Icone = icones[toast.tipo] || Info

  return (
    <div className={`toast-feedback toast-${toast.tipo || 'sucesso'}`} role="status" aria-live="polite">
      <Icone size={18} />
      <span>{toast.mensagem}</span>
      <button type="button" aria-label="Fechar aviso" onClick={() => setToast(null)}><X size={15} /></button>
    </div>
  )
}
