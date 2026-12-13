import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import clsx from "clsx";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "outline";

type ButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
  };

const variantClasses: Record<
  ButtonVariant,
  string
> = {
  primary: `
  bg-[var(--theme-primary-color,#506fe4)]
  text-white
  hover:bg-[var(--theme-primary-hover,#3a5de1)]
`,

  secondary: `
    bg-[var(--pos-primary-soft,rgba(80,111,228,0.1))]
    text-[var(--theme-primary-color,#506fe4)]
    hover:bg-[var(--theme-primary-color,#506fe4)]
    hover:text-white
  `,

  danger: `
    bg-[#f9616d]
    text-white
    hover:bg-[#e54b57]
  `,

  outline: `
    border
    border-[var(--theme-border-color,#D7DCE5)]
    bg-[var(--theme-card-bg,#ffffff)]
    text-[var(--theme-text-primary,#141d46)]
    hover:bg-[var(--pos-surface-2,#f9faff)]
  `,
};

function Button({

  children,

  variant = "primary",

  loading = false,

  disabled,

  leftIcon,

  rightIcon,

  className,

  ...props

}: ButtonProps) {

  return (

    <button

      {...props}

      disabled={disabled || loading}

      className={clsx(

        `
        group
        relative
        overflow-hidden
        inline-flex
        items-center
        justify-center
        gap-2
        rounded-[3px]
        px-[25px]
        py-[9px]
        text-[22.5px]
        font-medium
        shadow-none
        transition-all
        duration-150
        active:scale-[0.98]
        disabled:opacity-50
        disabled:pointer-events-none
        cursor-pointer
        `,

        variantClasses[variant],

        className

      )}

    >

      {/* Glass Reflection */}

      <span
        className="
          pointer-events-none
          absolute
          inset-0
          overflow-hidden
          rounded-xl
        "
      >
        <span
          className="
            absolute
            top-0
            -left-[140%]

            h-full
            w-14

            rotate-12

            bg-white/25
            blur-sm

            transition-all
            duration-700

            group-hover:left-[160%]
          "
        />
      </span>

      {/* Content */}

      <span
        className="
          relative
          z-10

          inline-flex
          items-center
          gap-2
        "
      >

        {loading ? (

          "Saving..."

        ) : (

          <>

            {leftIcon}

            {children}

            {rightIcon}

          </>

        )}

      </span>

    </button>

  );

}

export default Button;