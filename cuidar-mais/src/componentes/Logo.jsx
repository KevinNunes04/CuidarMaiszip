import { Cross } from 'lucide-react'

export default function Logo() {
  return (
    <div className="logo">
      <div className="logo-icone"><Cross size={24} /></div>
      <div>
        <strong>Cuidar Mais</strong>
        <span>Sua saúde em boas mãos</span>
      </div>
    </div>
  )
}
