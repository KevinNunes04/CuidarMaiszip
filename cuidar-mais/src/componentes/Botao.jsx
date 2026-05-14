export default function Botao({ children, tipo = 'button', variante = 'primario', className = '', ...props }) {
  return (
    <button type={tipo} className={`botao botao-${variante} ${className}`} {...props}>
      {children}
    </button>
  )
}
