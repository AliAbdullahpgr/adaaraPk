import { Search, MessageCircle, Package, Phone, MapPin } from "lucide-react";
import { ORDER_STEPS, CONTACT } from "~/lib/constants";
import { getWhatsAppLink } from "~/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  Search: <Search className="h-6 w-6" />,
  MessageCircle: <MessageCircle className="h-6 w-6" />,
  Package: <Package className="h-6 w-6" />,
};

export function HowToOrder() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-emerald relative overflow-hidden">
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-40 h-40 border border-white rounded-full" />
        <div className="absolute top-20 left-20 w-32 h-32 border border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-56 h-56 border border-white rounded-full" />
        <div className="absolute bottom-20 right-20 w-40 h-40 border border-white rounded-full" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-white/10 text-gold rounded-full text-sm font-medium uppercase tracking-wider mb-4">
            Simple & Easy
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5">
            How to Order
          </h2>
          <p className="text-emerald-200 text-lg max-w-2xl mx-auto leading-relaxed">
            Getting your perfect everyday wear is just a few steps away
          </p>
        </div>

        {/* Steps */}
        <div className="relative max-w-4xl mx-auto mb-20">
          {/* Connection Line */}
          <div className="absolute top-12 left-[calc(16.67%+40px)] right-[calc(16.67%+40px)] h-0.5 bg-gradient-to-r from-gold/50 via-white/30 to-gold/50 hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {ORDER_STEPS.map((step, index) => (
              <div key={index} className="relative text-center group">
                {/* Step Circle */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:bg-white/20 group-hover:scale-105">
                    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-emerald shadow-lg">
                      {iconMap[step.icon]}
                    </div>
                  </div>
                  {/* Step Number Badge */}
                  <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gold text-charcoal text-sm font-bold flex items-center justify-center shadow-md">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-serif text-2xl font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-emerald-200 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-3">
              Get in Touch
            </h3>
            <p className="text-emerald-200">
              We'd love to hear from you. Reach out through any of these channels.
            </p>
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {/* WhatsApp */}
            <a
              href={getWhatsAppLink(CONTACT.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 hover:bg-[#25D366]/20 hover:border-[#25D366]/50"
            >
              <div className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                <MessageCircle className="h-6 w-6 text-white" fill="white" />
              </div>
              <span className="text-white font-medium mb-1">WhatsApp</span>
              <span className="text-emerald-300 text-sm">+92 318 8539704</span>
            </a>

            {/* Phone */}
            <a
              href={`tel:${CONTACT.phone}`}
              className="group flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 hover:bg-gold/20 hover:border-gold/50"
            >
              <div className="w-14 h-14 rounded-full bg-gold flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                <Phone className="h-6 w-6 text-charcoal" />
              </div>
              <span className="text-white font-medium mb-1">Call Us</span>
              <span className="text-emerald-300 text-sm">0318 8539704</span>
            </a>

            {/* Instagram */}
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center p-6 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 hover:bg-gradient-to-br hover:from-purple-600/20 hover:to-pink-500/20 hover:border-pink-500/50"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110">
                <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <span className="text-white font-medium mb-1">Instagram</span>
              <span className="text-emerald-300 text-sm">@adaraa.pk</span>
            </a>
          </div>

          {/* Location Badge */}
          <div className="flex items-center justify-center gap-2 text-emerald-200">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">Based in Multan, Pakistan</span>
          </div>
        </div>
      </div>
    </section>
  );
}
