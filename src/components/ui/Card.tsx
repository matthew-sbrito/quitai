import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  raised?: boolean;
}

export function Card({ raised = true, className = "", ...props }: CardProps) {
  return (
    <div
      className={`border border-line ${raised ? "bg-paper-raised" : "bg-transparent"} ${className}`}
      {...props}
    />
  );
}
