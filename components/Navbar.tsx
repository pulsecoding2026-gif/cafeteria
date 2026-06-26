import { useState } from "react";
import { Menu, X, Coffee } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Cardápio", href: "#cardapio" },
    { label: "Localização", href: "#localizacao" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-stone-950/90 backdrop-blur-md border-b border-amber-900/30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-amber-700 flex items-center justify-center shadow-lg group-hover:bg-amber-600 transition-colors duration-200">
            <Coffee size={18} className="text-amber-100" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-amber-100 font-bold text-lg tracking-tight">Café Raízes</span>
            <span className="text-amber-500/70 text-[10px] uppercase tracking-widest font-medium">Artesanal</span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-4 py-2 rounded-lg text-stone-300 hover:text-amber-300 hover:bg-amber-900/20 text-sm font-medium transition-all duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a
              href="#cardapio"
              className="px-5 py-2 rounded-lg bg-amber-700 hover:bg-amber-600 text-amber-50 text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-amber-700/30"
            >
              Ver Cardápio
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-stone-300 hover:text-amber-300 hover:bg-amber-900/20 transition-colors duration-200"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
          open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="px-6 pb-5 pt-1 flex flex-col gap-1 border-t border-amber-900/20">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 rounded-lg text-stone-300 hover:text-amber-300 hover:bg-amber-900/20 text-sm font-medium transition-all duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2">
            <a
              href="#cardapio"
              onClick={() => setOpen(false)}
              className="block px-5 py-2.5 rounded-lg bg-amber-700 hover:bg-amber-600 text-amber-50 text-sm font-semibold text-center transition-all duration-200"
            >
              Ver Cardápio
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}