export default function EstadoVazio({ titulo, texto }) {
  return (
    <div className="estado-vazio">
      <strong>{titulo}</strong>
      <p>{texto}</p>
    </div>
  )
}
