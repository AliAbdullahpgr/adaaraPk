"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "~/lib/constants";
import { cn } from "~/lib/utils";
import { WhatsAppButton } from "~/components/ui/WhatsAppButton";

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="text-sm uppercase tracking-widest text-charcoal-600 hover:text-emerald-800 transition-colors font-medium relative group"
    >
      {label}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-800 transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "glass-nav py-2" : "bg-transparent py-4"
      )}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between">
          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-charcoal-800 hover:text-emerald-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Desktop Navigation (Left) */}
          <div className="hidden md:flex items-center gap-8 flex-1">
            {NAV_LINKS.slice(0, Math.ceil(NAV_LINKS.length / 2)).map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
          </div>

          {/* Logo (Center) */}
          <div className="flex-shrink-0 flex justify-center flex-1 md:flex-none">
            <Link
              href="/"
              className="font-serif text-2xl md:text-3xl font-bold tracking-tight hover:opacity-80 transition-opacity"
            >
              <span className="text-charcoal-900">Adaara</span>
              <span className="text-gold">Pk</span>
            </Link>
          </div>

          {/* Desktop Navigation (Right) */}
          <div className="hidden md:flex items-center gap-8 flex-1 justify-end">
            {NAV_LINKS.slice(Math.ceil(NAV_LINKS.length / 2)).map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
            <div className="w-px h-6 bg-charcoal-200 mx-2" />
            <WhatsAppButton variant="icon" size="sm" />
          </div>

          {/* Mobile Actions (Right) */}
          <div className="md:hidden flex items-center gap-2">
            <WhatsAppButton variant="icon" size="sm" />
          </div>
        </div>

        {/* Mobile Navigation Content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-cream/95 backdrop-blur-xl border-t border-charcoal-900/5 mt-2 absolute left-0 right-0 px-4 pb-4 shadow-xl"
            >
              <div className="flex flex-col gap-4 py-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-serif text-charcoal-800 hover:text-emerald-800 transition-colors py-2 border-b border-charcoal-900/5"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
