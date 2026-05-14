export default function TituloTela({ titulo, subtitulo }) {
  return (
    <div className="titulo-tela">
      <h1>{titulo}</h1>
      {subtitulo ? <p>{subtitulo}</p> : null}
    </div>
  )
}
