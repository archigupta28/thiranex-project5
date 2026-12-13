import {
  forwardRef,
  type InputHTMLAttributes,
} from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  helper?: string;
  error?: string;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
function Input(
{
  label,
  helper,
  error,
  id,
  className = "",
  ...props
}: InputProps,
ref
) {
  return (
    <div className="space-y-1.5">

      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}

      <input
      ref={ref}
        id={id}
        {...props}
        className={[
          "w-full rounded-[3px] border border-[var(--theme-border-color,#D7DCE5)] bg-[var(--theme-card-bg,#ffffff)] px-3.5 py-2.5",
          "text-[24px] text-[var(--theme-text-primary,#141d46)] placeholder:text-[var(--theme-text-muted,#8A98AC)]",
          "transition-colors duration-150 shadow-none",
          "focus:border-[var(--theme-primary-color,#506fe4)] focus:outline-none",
          "disabled:bg-gray-100 disabled:cursor-not-allowed",
          error ? "border-[#f9616d] focus:border-[#f9616d]" : "",
          className,
        ].join(" ")}
      />

      {helper && !error && (
        <p className="text-xs text-gray-500">
          {helper}
        </p>
      )}

      {error && (
        <p className="text-xs text-red-600">
          {error}
        </p>
      )}

    </div>
  );
}

);

export default Input;