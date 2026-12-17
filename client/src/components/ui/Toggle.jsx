import { useToggle } from "../../hooks/useToggle";

function Toggle({ checked, defaultChecked = false, onChange, disabled = false, id, ariaLabel = "Toggle switch", className = "", }) {
  const { value: internalChecked, toggle } = useToggle(defaultChecked);
  const isControlled = checked !== undefined;
  const isOn = isControlled ? checked : internalChecked;

  function handleClick() {
    if (disabled) return;

    const nextValue = !isOn;
    if (!isControlled) {
      toggle();
    }
    onChange?.(nextValue);
  }

  return(
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={handleClick}
      className={`inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent p-0.5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:cursor-not-allowed disabled:opacity-50 ${
        isOn ? "bg-primary" : "bg-gray-300"
      } ${className}`}
    >
      <span
        className={`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          isOn ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default Toggle;