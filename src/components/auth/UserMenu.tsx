import { LogOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "../../hooks/useAuthStore";

export function UserMenu() {
  const { user, signOut } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  if (!user) return null;

  const email = user.email ?? "";
  const initial = email.charAt(0).toUpperCase() || "?";
  const picture = user.user_metadata["avatar_url"];

  console.log({ user });

  return (
    <div ref={containerRef} className="relative">
      {picture != null ? (
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-label="Menu da conta"
          className="flex h-9 w-9 items-center justify-center rounded-3xl cursor-pointer overflow-hidden"
        >
          <img src={picture} alt={user.user_metadata["full_name"] ?? email} />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-label="Menu da conta"
          className="flex h-9 w-9 items-center justify-center rounded-3xl border-ink bg-ink text-sm font-semibold text-paper transition-colors hover:border-teal hover:bg-teal cursor-pointer"
        >
          {initial}
        </button>
      )}

      <div
        className={`absolute right-0 top-full z-40 mt-2 w-56 border border-line bg-paper-raised shadow-xl transition-all duration-200 ease-out  ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100 pointer-events-auto"
            : "translate-y-2 scale-95 opacity-0 pointer-events-none"
        }`}
      >
        <p className="truncate border-b border-line px-4 py-3 text-sm text-ink-soft">
          {email}
        </p>
        <button
          type="button"
          onClick={() => {
            setIsOpen(false);
            signOut();
          }}
          className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm font-medium text-ink transition-colors hover:text-amber cursor-pointer"
        >
          <LogOut size={14} /> Sair
        </button>
      </div>
    </div>
  );
}
