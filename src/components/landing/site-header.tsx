import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/logo";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const links = [
  { label: "Platform", href: "#features" },
  { label: "Intelligence Map", href: "#map" },
  { label: "How It Works", href: "#how" },
  { label: "Impact", href: "#impact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2.5" : "py-4",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300",
            scrolled ? "glass-strong shadow-lg shadow-foreground/5" : "",
          )}
        >
          <a href="#" aria-label="IHINGA AI home">
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="grid place-items-center w-9 h-9 rounded-full hover:bg-secondary transition"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a href="/signin">
              <Button variant="ghost">
                Sign in
              </Button>
            </a>
            <a href="/signup">
              <Button>
                Request Demo
              </Button>
            </a>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-xl text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="glass-strong mt-2 flex flex-col gap-1 rounded-2xl p-3 shadow-lg md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <button
                onClick={toggle}
                aria-label="Toggle theme"
                className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {theme === "dark" ? <><Sun className="w-4 h-4" /> Light mode</> : <><Moon className="w-4 h-4" /> Dark mode</>}
              </button>
              <a href="/signin">
                <Button variant="outline" className="w-full">
                  Sign in
                </Button>
              </a>
              <a href="/signup">
                <Button className="w-full">
                  Request Demo
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
