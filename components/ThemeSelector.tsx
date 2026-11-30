import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type ThemePreference } from "@/lib/theme";
import { cn } from "@/lib/utils";

const options: {
  value: ThemePreference;
  label: string;
  description: string;
  Icon: typeof Sun;
}[] = [
  { value: "claro", label: "Claro", description: "Fundo claro", Icon: Sun },
  { value: "escuro", label: "Escuro", description: "Fundo escuro", Icon: Moon },
  {
    value: "sistema",
    label: "Sistema",
    description: "Segue o aparelho",
    Icon: Monitor,
  },
];

function CurrentIcon({ preference, resolved }: { preference: ThemePreference; resolved: "claro" | "escuro" }) {
  if (preference === "sistema") return <Monitor size={17} aria-hidden="true" />;
  return resolved === "escuro" ? (
    <Moon size={17} aria-hidden="true" />
  ) : (
    <Sun size={17} aria-hidden="true" />
  );
}

/**
 * Seletor de tema da cafeteria.
 * `menu` (padrão): botão compacto com lista suspensa, usado no cabeçalho.
 * `list`: três opções lado a lado, usado no menu do celular.
 */
export default function ThemeSelector({
  layout = "menu",
}: {
  layout?: "menu" | "list";
}) {
  const { preference, resolved, setPreference } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open ]);

  if (layout === "list") {
    return (
      <div role="group" aria-label="Escolher tema">
        <p className="px-1 pb-2 text-xs font-semibold uppercase tracking-widest text-stone-400 dark:text-stone-500">
          Tema
        </p>
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-stone-200 bg-stone-100 p-1 dark:border-stone-800 dark:bg-stone-900">
          {options.map(({ value, label, Icon }) => {
            const active = preference === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setPreference(value)}
                aria-pressed={active}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg px-2 py-2.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600",
                  active
                    ? "bg-white text-amber-800 shadow-sm dark:bg-stone-800 dark:text-amber-300"
                    : "text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
                )}
              >
                <Icon size={17} aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const current = options.find((option) => option.value === preference);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Tema atual: ${current?.label}. Escolher tema`}
        className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm font-medium text-stone-600 shadow-sm transition-colors duration-200 hover:border-amber-300 hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-amber-700 dark:hover:text-amber-300"
      >
        <CurrentIcon preference={preference} resolved={resolved} />
        <span className="hidden lg:inline">{current?.label}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Temas disponíveis"
          className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl border border-stone-200 bg-white py-1.5 shadow-lg dark:border-stone-800 dark:bg-stone-900"
        >
          {options.map(({ value, label, description, Icon }) => {
            const active = preference === value;
            return (
              <button
                key={value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setPreference(value);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors duration-200 hover:bg-amber-50 focus-visible:bg-amber-50 focus-visible:outline-none dark:hover:bg-stone-800 dark:focus-visible:bg-stone-800"
              >
                <Icon
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-amber-700 dark:text-amber-400"
                />
                <span className="flex-1">
                  <span className="block text-sm font-medium text-stone-800 dark:text-stone-100">
                    {label}
                  </span>
                  <span className="block text-xs text-stone-500 dark:text-stone-400">
                    {description}
                  </span>
                </span>
                {active && (
                  <Check size={16} aria-hidden="true" className="shrink-0 text-amber-700 dark:text-amber-400" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
