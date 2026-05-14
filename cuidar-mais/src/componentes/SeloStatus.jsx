export default function SeloStatus({ status }) {
  const classe = String(status || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return <span className={`selo selo-${classe}`}>{status}</span>
}
