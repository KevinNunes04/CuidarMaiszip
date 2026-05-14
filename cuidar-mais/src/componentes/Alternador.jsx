export default function Alternador({ ativo, aoAlternar, rotulo }) {
  return (
    <button
      type="button"
      className={`alternador ${ativo ? 'ativo' : ''}`}
      role="switch"
      aria-checked={ativo}
      aria-label={rotulo}
      onClick={() => aoAlternar(!ativo)}
    >
      <span className="alternador-trilho">
        <span className="alternador-bolinha" />
      </span>
      <small>{ativo ? 'Ativado' : 'Desativado'}</small>
    </button>
  )
}
