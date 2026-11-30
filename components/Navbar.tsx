import { useState } from "react";
import { Menu, X, Coffee } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeSelector from "@/components/ThemeSelector";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Cardápio", href: "#cardapio" },
    { label: "Localização", href: "#localizacao" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur-md dark:border-amber-900/30 dark:bg-stone-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-700 shadow-lg transition-colors duration-200 group-hover:bg-amber-600">
            <Coffee size={18} className="text-amber-100" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-stone-800 dark:text-amber-100">Café Raízes</span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-amber-700/70 dark:text-amber-500/70">Artesanal</span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-stone-600 transition-all duration-200 hover:bg-amber-50 hover:text-amber-800 dark:text-stone-300 dark:hover:bg-amber-900/20 dark:hover:text-amber-300"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="ml-2">
            <ThemeSelector />
          </li>
          <li className="ml-2">
            <a
              href="#cardapio"
              className="rounded-lg bg-amber-700 px-5 py-2 text-sm font-semibold text-amber-50 shadow-md transition-all duration-200 hover:bg-amber-600 hover:shadow-amber-700/30"
            >
              Ver Cardápio
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="rounded-lg p-2 text-stone-600 transition-colors duration-200 hover:bg-amber-50 hover:text-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 md:hidden dark:text-stone-300 dark:hover:bg-amber-900/20 dark:hover:text-amber-300"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="flex flex-col gap-1 border-t border-stone-200 px-6 pb-5 pt-1 dark:border-amber-900/20">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-stone-600 transition-all duration-200 hover:bg-amber-50 hover:text-amber-800 dark:text-stone-300 dark:hover:bg-amber-900/20 dark:hover:text-amber-300"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href="#cardapio"
              onClick={() => setOpen(false)}
              className="block rounded-lg bg-amber-700 px-5 py-2.5 text-center text-sm font-semibold text-amber-50 transition-all duration-200 hover:bg-amber-600"
            >
              Ver Cardápio
            </a>
          </li>
          <li className="mt-4">
            <ThemeSelector layout="list" />
          </li>
        </ul>
      </div>
    </nav>
  );
}
