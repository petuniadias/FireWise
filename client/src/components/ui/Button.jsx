function Button({
  children = "",
  variant = "primary",
  disabled = false,
  fullWidth = true,
  LeftIcon,
  RightIcon,
  className = "",
  type = "button",
  ...props
}) {
  const variants = {
    primary: "bg-primary cursor-pointer",
    outlined: "border border-primary text-primary cursor-pointer",
    dark: "border border-black text-black dark:border-neutral-300 dark:text-neutral-100 cursor-pointer",
    danger: "border border-red-500 text-red-500 cursor-pointer",
  };

  const variantClass = disabled
    ? "bg-gray-100 text-gray-300 cursor-not-allowed"
    : variants[variant] ?? variants.primary;

  return (
    <button
      type={type}
      disabled={disabled}
      className={`p-3 flex flex-row shrink-0 items-center justify-center gap-2 whitespace-nowrap ${
        fullWidth ? "w-full" : "w-auto px-6"
      } ${variantClass} ${className}`}
      {...props}
    >
      {LeftIcon && <LeftIcon className="w-5 h-5 shrink-0" />}
      {children}
      {RightIcon && <RightIcon className="w-5 h-5 shrink-0" />}
    </button>
  );
}

export default Button;