import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeSelector from "@/components/ThemeSelector";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "A casa", href: "#a-casa" },
    { label: "Cardápio", href: "#cardapio" },
    { label: "Onde estamos", href: "#localizacao" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href="#topo" className="font-display text-[22px] font-semibold tracking-tight text-ink">
          Café Raízes
          <span className="ml-2 hidden align-middle text-[11px] font-sans font-medium uppercase tracking-[0.18em] text-muted sm:inline">
            Vila Madalena
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] text-muted transition-colors duration-150 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <ThemeSelector />
          <a
            href="#cardapio"
            className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors duration-150 hover:bg-accent"
          >
            Ver cardápio
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeSelector />
          <button
            type="button"
            className="rounded-md p-2 text-ink transition-colors hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden transition-all duration-200 md:hidden",
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav aria-label="Menu do celular" className="border-t border-line px-5 py-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 text-[15px] text-ink last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cardapio"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-md bg-ink px-4 py-2.5 text-center text-sm font-medium text-paper"
          >
            Ver cardápio
          </a>
        </nav>
      </div>
    </header>
  );
}
