import type { LucideIcon } from "lucide-react";

interface ImageActionButtonProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export function ImageActionButton({ icon: Icon, label, onClick, disabled }: ImageActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-line text-ink-soft transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
    >
      <Icon size={16} />
    </button>
  );
}
