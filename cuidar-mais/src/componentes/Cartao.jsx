export default function Cartao({ children, className = '', ...props }) {
  return <section className={`cartao ${className}`} {...props}>{children}</section>
}
