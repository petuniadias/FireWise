function Button({ children = "", variant = "primary", disabled = false, fullWidth = true, LeftIcon, RightIcon, ...props }) {
  const variants = {
    primary: "bg-primary cursor-pointer",
    outlined: "border border-primary text-primary cursor-pointer",
    dark: "border border-black text-black cursor-pointer",
    danger: "border border-red-500 text-red-500 cursor-pointer",
  };

  const variantClass = disabled
    ? "bg-gray-100 text-gray-300 cursor-not-allowed"
    : variants[variant] ?? variants.primary;

  return (
    <button
      disabled={disabled}
      className={`p-3 flex justify-center gap-3 items-center ${fullWidth ? "w-full" : "w-auto h-fit px-6"} ${variantClass}`}
      {...props}
    >
      {LeftIcon && <LeftIcon />}
      {children}
      {RightIcon && <RightIcon />}
    </button>
  );
}

export default Button;