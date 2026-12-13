import type { ReactNode } from "react";
import clsx from "clsx";

type CardProps = {
  children: ReactNode;
  className?: string;
};

function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        "posnic-card rounded-[3px] bg-[var(--theme-card-bg,#ffffff)] p-5 shadow-xs transition-shadow",
        className
      )}
    >
      {children}
    </div>
  );
}

export default Card;
