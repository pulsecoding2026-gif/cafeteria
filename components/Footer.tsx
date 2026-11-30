import { Globe, MessageCircle, Camera, Send, Coffee } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Footer() {
  const socialLinks = [
    { icon: Camera, label: "Instagram", href: "#" },
    { icon: MessageCircle, label: "WhatsApp", href: "#" },
    { icon: Send, label: "Telegram", href: "#" },
    { icon: Globe, label: "Site", href: "#" },
  ];

  return (
    <footer className="border-t border-stone-700/60 bg-stone-900 dark:border-stone-800 dark:bg-stone-950">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col items-center gap-6">
          {/* Logo / Nome */}
          <div className="flex flex-col items-center gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-700">
              <Coffee size={20} className="text-amber-100" />
            </div>
            <span className="text-xl font-bold tracking-tight text-amber-100">
              Café Raízes
            </span>
            <span className="text-sm text-stone-400">
              Sabor artesanal em cada xícara
            </span>
          </div>

          {/* Divider */}
          <div className="h-px w-16 bg-amber-700/50" />

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full",
                  "border border-stone-700 bg-stone-800 text-stone-400",
                  "transition-all duration-200 hover:border-amber-600/60 hover:bg-amber-800/40 hover:text-amber-300"
                )}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Links de navegação rápida */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {[
              { label: "Cardápio", href: "#cardapio" },
              { label: "Localização", href: "#localizacao" },
              { label: "Contato", href: "#contato" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-stone-400 transition-colors duration-200 hover:text-amber-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Divider */}
          <div className="h-px w-full bg-stone-700/50 dark:bg-stone-800" />

          {/* Copyright */}
          <p className="text-center text-xs text-stone-500">
            © {new Date().getFullYear()} Café Raízes — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
