import Link from "next/link";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { SITE, CONTACT, NAV_LINKS } from "~/lib/constants";
import { getWhatsAppLink } from "~/lib/utils";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-950 text-cream-200 border-t border-charcoal-900">
      <div className="container-custom py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-2 space-y-6">
            <Link href="/" className="font-serif text-3xl md:text-4xl font-bold text-cream tracking-tight">
              Ahmad Rafay
            </Link>
            <p className="text-emerald-500 uppercase tracking-widest text-xs font-medium">{SITE.tagline}</p>
            <p className="mt-4 text-cream-400 leading-relaxed max-w-md font-light">
              Traditional hand-embroidered shirts & trousers from Rajanpur.
              Every piece is crafted with love and dedication by skilled artisans, preserving a legacy of elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-medium text-cream mb-6">
              Explore
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-400 transition-colors hover:text-emerald-400 uppercase tracking-wider text-xs relative group inline-block"
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-emerald-400 transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-medium text-cream mb-6">
              Connect
            </h3>
            <div className="flex gap-4 mb-8">
              <a
                href={getWhatsAppLink(CONTACT.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-cream-700 text-cream transition-all hover:border-emerald-500 hover:text-emerald-400"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4 transition-transform group-hover:scale-110" />
              </a>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-cream-700 text-cream transition-all hover:border-emerald-500 hover:text-emerald-400"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4 transition-transform group-hover:scale-110" />
              </a>
              <a
                href={CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-10 w-10 items-center justify-center rounded-full border border-cream-700 text-cream transition-all hover:border-emerald-500 hover:text-emerald-400"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4 transition-transform group-hover:scale-110" />
              </a>
            </div>
            <div className="space-y-2 text-sm text-cream-500 font-mono">
              <p>WA: {CONTACT.whatsapp}</p>
              <p>IG: {CONTACT.instagram}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-charcoal-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-charcoal-500 uppercase tracking-widest">
              © {currentYear} {SITE.name}.
            </p>
            <p className="flex items-center gap-1 text-xs text-charcoal-500 uppercase tracking-widest">
              Made in Rajanpur, Pakistan
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
