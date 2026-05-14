export default function CampoTexto({ rotulo, erro, ...props }) {
  return (
    <label className="campo">
      <span>{rotulo}</span>
      <textarea {...props} />
      {erro ? <small className="erro">{erro}</small> : null}
    </label>
  )
}
