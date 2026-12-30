import { Eye, EyeOff } from "lucide-react";
import { useToggle } from "../../hooks/useToggle";

function Input({
  children = "",
  id,
  type = "text",
  icon,
  passwordToggle = false,
  value,
  onChange,
  className = "",
  inputClassName = "",
  LeftIcon,
  placeholder,
}) {
  const { value: visible, toggle: toggleVisible } = useToggle(false);

  const isPassword = type === "password" && passwordToggle;
  const inputType = isPassword && visible ? "text" : type;

  return (
    <div className={`flex flex-col gap-1 w-full ${className}`}>
      {children && <label htmlFor={id}>{children}</label>}
      <div className="border border-default w-full p-3 relative flex items-center gap-2">
        {LeftIcon && <LeftIcon className="w-5 h-5 shrink-0" />}
        <input
          id={id}
          type={inputType}
          placeholder={placeholder ?? (typeof children === "string" ? children : "")}
          value={value}
          onChange={onChange}
          className={`focus:outline-none w-full min-w-0 ${inputClassName}`}
        />

        {isPassword ? (
          <button
            type="button"
            onClick={toggleVisible}
            className="absolute right-3"
          >
            {visible ? <Eye size={24} /> : <EyeOff size={24} />}
          </button>
        ) : (
          icon && <span>{icon}</span>
        )}
      </div>
    </div>
  );
}

export default Input;