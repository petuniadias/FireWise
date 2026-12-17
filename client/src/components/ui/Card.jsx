export default function Card({children, className=""}) {
  return(
    <div className={`border p-6 ${className}`}>
      {children}
    </div>
  )
}