import { UserMenu } from "../auth/UserMenu";
import { useAuthStore } from "../../hooks/useAuthStore";

const NAV_LINKS = [
  { href: "#calculadora", label: "Calculadora" },
  { href: "#sistemas", label: "SAC vs Price" },
  { href: "#duvidas", label: "Dúvidas" },
];

export function Header() {
  const { user, openAuthModal } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#topo" className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" className="h-7 w-7" />
          <span className="font-display text-xl font-medium text-ink">Quitaí</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-teal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#calculadora"
            className="border border-ink bg-ink px-4 py-2 text-sm font-semibold text-paper transition-colors hover:border-teal hover:bg-teal"
          >
            Simular agora
          </a>

          {user ? (
            <UserMenu />
          ) : (
            <button
              type="button"
              onClick={openAuthModal}
              className="border border-line px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-teal hover:text-teal cursor-pointer"
            >
              Entrar
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
