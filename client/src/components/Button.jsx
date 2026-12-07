function Button({ children = "Click me", variant = "primary", disabled = false}) {
  
  const variants = {
    primary: "bg-primary cursor-pointer",
    outlined: "border border-primary text-primary cursor-pointer",
    disabled: "bg-gray-100 text-gray-300 cursor-not-allowed"
  }

  const variantClass = variants[variant] ?? variants.primary;

  return (
    <button 
      disabled={variant === "disabled"}
      className={`p-3 w-full ${variantClass}`}
    >
      {children}
    </button>
  )
}

export default Button