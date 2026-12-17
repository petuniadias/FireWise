import { Eye, EyeOff } from "lucide-react";
import { useToggle } from "../../hooks/useToggle";

function Input({children = "", id, type = "text", icon, passwordToggle = false, value, onChange, className="", LeftIcon}) {

  const { value: visible, toggle: toggleVisible } = useToggle(false);

  const isPassword = type === "password" && passwordToggle;
  const inputType = isPassword && visible ? "text" : type;

  return (
    <div className='flex flex-col gap-1 w-full '>
      <label htmlFor={id}>{children}</label>
      <div className="border border-default w-fill p-3 relative flex items-center">
        {LeftIcon && <LeftIcon />}
        <input 
          id={id} 
          type={inputType}
          placeholder={children}
          value={value}
          onChange={onChange}
          className={`focus:outline-none w-full ${className}`}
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
          icon && (
            <span>
              {icon}
            </span>
          )
        )}

      </div>
    </div>
  )
}

export default Input