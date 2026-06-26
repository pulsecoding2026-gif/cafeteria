import { Globe, MessageCircle, Camera, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Footer() {
  const socialLinks = [
    { icon: Camera, label: "Instagram", href: "#" },
    { icon: MessageCircle, label: "WhatsApp", href: "#" },
    { icon: Send, label: "Telegram", href: "#" },
    { icon: Globe, label: "Site", href: "#" },
  ];

  return (
    <footer className="bg-stone-900 border-t border-stone-700/60">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col items-center gap-6">
          {/* Logo / Nome */}
          <div className="flex flex-col items-center gap-1">
            <span className="text-2xl">☕</span>
            <span className="text-xl font-bold tracking-tight text-amber-100">
              Café Raízes
            </span>
            <span className="text-stone-400 text-sm">
              Sabor artesanal em cada xícara
            </span>
          </div>

          {/* Divider */}
          <div className="w-16 h-px bg-amber-700/50" />

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center",
                  "bg-stone-800 border border-stone-700 text-stone-400",
                  "hover:bg-amber-800/40 hover:border-amber-600/60 hover:text-amber-300",
                  "transition-all duration-200"
                )}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Links de navegação rápida */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {["Cardápio", "Localização", "Contato"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace("ã", "a").replace("ç", "c")}`}
                className="text-stone-400 text-sm hover:text-amber-300 transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-full h-px bg-stone-700/50" />

          {/* Copyright */}
          <p className="text-stone-500 text-xs text-center">
            © {new Date().getFullYear()} Café Raízes — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
