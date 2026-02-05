import Link from "next/link";
import { Instagram, MessageCircle, Phone, MapPin } from "lucide-react";
import { SITE, CONTACT, NAV_LINKS } from "~/lib/constants";
import { getWhatsAppLink } from "~/lib/utils";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream-200">
      {/* Main Footer Content */}
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-16">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl md:text-4xl font-bold text-cream tracking-tight">
                Adaara
              </span>
              <span className="font-serif text-3xl md:text-4xl font-light text-gold">
                Pk
              </span>
            </Link>
            <p className="text-gold uppercase tracking-widest text-xs font-medium">
              {SITE.tagline}
            </p>
            <p className="text-cream-400 leading-relaxed max-w-md font-light">
              Everyday Pakistani wear for confident women. We believe in comfort,
              quality, and honest pricing — because you deserve nothing less.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-cream-500">
              <MapPin className="h-4 w-4 text-gold" />
              <span className="text-sm">{CONTACT.location}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-medium text-cream mb-6">
              Explore
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-400 transition-colors hover:text-gold uppercase tracking-wider text-xs relative group inline-block"
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-lg font-medium text-cream mb-6">
              Connect With Us
            </h3>

            {/* Social Links */}
            <div className="flex gap-3 mb-8">
              <a
                href={getWhatsAppLink(CONTACT.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-11 w-11 items-center justify-center rounded-full bg-charcoal-800 text-cream transition-all hover:bg-[#25D366] hover:text-white"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
              </a>
              <a
                href={`tel:${CONTACT.phone}`}
                className="group flex h-11 w-11 items-center justify-center rounded-full bg-charcoal-800 text-cream transition-all hover:bg-gold hover:text-charcoal"
                aria-label="Phone"
              >
                <Phone className="h-5 w-5 transition-transform group-hover:scale-110" />
              </a>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-11 w-11 items-center justify-center rounded-full bg-charcoal-800 text-cream transition-all hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 hover:text-white"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 transition-transform group-hover:scale-110" />
              </a>
            </div>

            {/* Contact Details */}
            <div className="space-y-3">
              <a
                href={getWhatsAppLink(CONTACT.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream-400 hover:text-gold transition-colors"
              >
                <span className="text-xs uppercase tracking-wider text-cream-600 w-16">WhatsApp</span>
                <span className="text-sm font-medium">+92 318 8539704</span>
              </a>
              <a
                href={`tel:${CONTACT.phone}`}
                className="flex items-center gap-3 text-cream-400 hover:text-gold transition-colors"
              >
                <span className="text-xs uppercase tracking-wider text-cream-600 w-16">Call</span>
                <span className="text-sm font-medium">0318 8539704</span>
              </a>
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream-400 hover:text-gold transition-colors"
              >
                <span className="text-xs uppercase tracking-wider text-cream-600 w-16">Instagram</span>
                <span className="text-sm font-medium">{CONTACT.instagram}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-charcoal-500 uppercase tracking-widest">
              © {currentYear} {SITE.name}. All rights reserved.
            </p>
            <p className="flex items-center gap-2 text-xs text-charcoal-500">
              <span className="w-1.5 h-1.5 rounded-full bg-gold"></span>
              <span className="uppercase tracking-widest">Made with love in Multan, Pakistan</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
