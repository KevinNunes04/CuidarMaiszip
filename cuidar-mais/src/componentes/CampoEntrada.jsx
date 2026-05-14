export default function CampoEntrada({ rotulo, erro, ...props }) {
  return (
    <label className="campo">
      <span>{rotulo}</span>
      <input {...props} />
      {erro ? <small className="erro">{erro}</small> : null}
    </label>
  )
}
