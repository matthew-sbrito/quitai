# Quitaí

Landing page + real estate financing calculator for the Brazilian market. Vite + React 19 +
TypeScript + Tailwind CSS v4.

## Project rules

- **All UI is in Portuguese (pt-BR).** Text, labels, error messages, data content — everything in
  Portuguese. Don't introduce English strings in the interface.
- **`docs/calculator.md` is the source of truth for the calculation engine.** Any change to
  `src/utils/amortization.ts` (effective monthly rate, SAC, Price, extra amortizations) must stay
  consistent with that document. If behavior changes, update the document alongside it.
- **Tailwind v4 is configured via CSS**, in `src/index.css` (`@theme { ... }`). There is no
  `tailwind.config.js` — don't recreate one unless `@source`/plugins are needed that CSS can't
  cover. Design tokens (colors, fonts) live in the `--color-*` and `--font-*` variables inside
  `@theme`; dark mode overrides those same variables in `@media (prefers-color-scheme: dark)`.
  `--color-deep`/`--color-cream` are fixed (non-theme-flipping) tokens reserved for the footer,
  which stays dark-on-light regardless of the visitor's OS color scheme — don't swap them for
  `ink`/`paper` there, or the footer will invert in dark mode. Every other panel, including the
  calculator's result summary, comparison panel, and the exported/shared result image, follows the
  site theme and uses the regular flipping tokens (`ink`, `paper`, `teal`, `amber`, `sage`, ...).
- **Organized by folder, not by single feature:**
  - `components/ui/` — generic, domain-agnostic primitives (Input, Button, Card, ...).
  - `components/{layout,home,calculator,sections}/` — composition specific to each site area.
  - `hooks/` — reusable state and logic (e.g. `useCalculator` holds form state and memoizes the
    result via `utils/amortization.ts`).
  - `utils/` — pure functions (calculation, formatting, validation). No state or JSX here.
  - `data/` — static content in Portuguese (FAQ, SAC/Price comparison) kept separate from components.
  - `types/` — shared calculator types.
- Monetary values are always formatted with `formatCurrencyBRL` (`utils/formatters.ts`), never by
  manually interpolating `R$` outside the masked inputs.

## Commands

```bash
npm run dev
npm run build   # includes type checking via tsc -b
npm run lint
```
