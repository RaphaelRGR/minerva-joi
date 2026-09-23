import { useState, useEffect } from "react";
import { Logo } from "./Logo";
import { Moon, Sun, Menu, X, ArrowUpRight, ShieldAlert } from "lucide-react";

interface NavbarProps {
  onOpenDiagnostic?: (source?: string) => void;
}

export function Navbar({ onOpenDiagnostic }: NavbarProps) {
  const [isDark, setIsDark] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const isDarkMode =
      localStorage.getItem("theme") === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDark(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  const navLinks = [
    { label: "Operational Graph", href: "#operational-graph" },
    { label: "Pontos de Ruptura", href: "#pontos-de-ruptura" },
    { label: "Gargalos Invisíveis", href: "#gargalos-invisiveis" },
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Fontes", href: "#fontes" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/80 shadow-xs"
          : "bg-background/60 backdrop-blur-xs border-b border-border/40"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-18">
        {/* Brand */}
        <a href="#" className="group flex items-center gap-2">
          <Logo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3.5 py-1.5 rounded-md text-xs tracking-wide uppercase font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Alternar modo escuro"
            className="p-2 rounded-lg border border-border/70 bg-card hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4 text-[#D5A54A]" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Primary CTA */}
          <button
            onClick={() => onOpenDiagnostic?.("navbar")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D493B] dark:bg-[#72B596] hover:bg-[#15362C] dark:hover:bg-[#5da082] text-xs font-semibold text-white dark:text-black shadow-xs transition-all cursor-pointer"
          >
            <span>Mapear minha operação</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menu"
            className="lg:hidden p-2 rounded-md border border-border/70 bg-card text-muted-foreground hover:text-foreground"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-border bg-background px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-border flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDiagnostic?.("mobile_menu");
              }}
              className="w-full text-center px-4 py-2.5 rounded-xl bg-[#1D493B] dark:bg-[#72B596] text-sm font-semibold text-white dark:text-black"
            >
              Mapear minha operação
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
