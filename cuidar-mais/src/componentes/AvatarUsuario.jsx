export default function AvatarUsuario({ usuario, tamanho = 'medio', className = '' }) {
  const inicial = usuario?.nome?.trim()?.[0]?.toUpperCase() || 'M'
  const foto = usuario?.fotoPerfil
  return (
    <div className={`avatar avatar-${tamanho} ${foto ? 'avatar-com-foto' : ''} ${className}`} aria-label={`Avatar de ${usuario?.nome || 'paciente'}`}>
      {foto ? <img src={foto} alt={`Foto de ${usuario?.nome || 'paciente'}`} /> : inicial}
    </div>
  )
}
