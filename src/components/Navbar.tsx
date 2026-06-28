import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#tech", label: "Stack" },
  { href: "#projects", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[color:var(--paper)]/85 backdrop-blur-md border-b border-border/50"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="serif text-2xl md:text-3xl text-foreground">P.H.T.</span>
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-primary transition-colors">
            — Est. 2024
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.25em]">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hairline-link text-foreground/80 hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="px-5 py-2 border border-border text-[11px] uppercase tracking-[0.25em] font-semibold hover:bg-primary hover:border-primary transition-all"
          >
            Inquiry
          </a>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="md:hidden size-10 grid place-items-center hover:text-primary transition-colors"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed inset-0 z-[60] bg-[color:var(--paper)] animate-fade-up">
          <div className="flex items-center justify-between px-6 h-16 border-b border-border">
            <span className="serif text-2xl">Menu</span>
            <button onClick={() => setOpen(false)} className="size-10 grid place-items-center" aria-label="Close menu">
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex flex-col p-8 gap-px bg-border">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="bg-[color:var(--paper)] px-2 py-6 serif text-5xl flex items-baseline gap-4 hover:text-primary transition-colors"
              >
                <span className="text-xs not-italic font-sans uppercase tracking-widest text-primary w-8">
                  0{i + 1}
                </span>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
