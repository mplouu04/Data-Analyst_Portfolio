"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn, scrollToSection } from "@/lib/utils";
import { siteConfig } from "@/lib/metadata";

const navLinks = [
  { label: "About", href: "about" },
  { label: "Skills", href: "skills" },
  { label: "Projects", href: "projects" },
  { label: "Dashboards", href: "dashboards" },
  { label: "Certifications", href: "certifications" },
  { label: "Contact", href: "contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    scrollToSection(href);
    setIsMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed left-4 right-4 top-4 z-50 mx-auto max-w-7xl rounded-xl border transition-all duration-300",
        isScrolled
          ? "border-border bg-background/80 backdrop-blur-lg shadow-lg"
          : "border-transparent bg-transparent"
      )}
    >
      <nav
        className="flex items-center justify-between px-4 py-3 md:px-6"
        aria-label="Main navigation"
      >
        <button
          onClick={() => handleNavClick("hero")}
          className="font-heading text-lg font-bold text-foreground cursor-pointer"
        >
          {siteConfig.name.split(" ")[0]}
          <span className="text-primary">.</span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="rounded-lg px-3 py-2 text-sm text-muted transition-colors duration-200 hover:bg-white/5 hover:text-foreground cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => handleNavClick("contact")}
          className="hidden rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90 md:inline-flex cursor-pointer"
        >
          Get in Touch
        </button>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="rounded-lg p-2 text-foreground md:hidden cursor-pointer"
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileOpen}
        >
          {isMobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {isMobileOpen && (
        <div className="border-t border-border px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className="w-full rounded-lg px-3 py-2 text-left text-sm text-muted transition-colors duration-200 hover:bg-white/5 hover:text-foreground cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => handleNavClick("contact")}
                className="mt-2 w-full rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground cursor-pointer"
              >
                Get in Touch
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
