import { Sparkles, BadgeCheck, Tag, Truck } from "lucide-react";
import { WHY_CHOOSE_US } from "~/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="h-7 w-7" />,
  BadgeCheck: <BadgeCheck className="h-7 w-7" />,
  Tag: <Tag className="h-7 w-7" />,
  Truck: <Truck className="h-7 w-7" />,
};

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-cream to-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-emerald/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-emerald/10 text-emerald rounded-full text-sm font-medium uppercase tracking-wider mb-4">
            Why AdaaraPk?
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-5">
            Why Choose Us
          </h2>
          <p className="text-charcoal-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Everyday Pakistani wear for confident women who value comfort, quality, and honest pricing
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {WHY_CHOOSE_US.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 text-center shadow-sm border border-charcoal/5 transition-all duration-500 hover:shadow-xl hover:shadow-emerald/10 hover:-translate-y-2"
            >
              {/* Icon Container */}
              <div className="relative inline-flex items-center justify-center w-18 h-18 mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald to-emerald-600 rounded-2xl rotate-6 transition-transform duration-300 group-hover:rotate-12" />
                <div className="relative flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald to-emerald-600 rounded-2xl text-white shadow-lg">
                  {iconMap[item.icon]}
                </div>
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">
                {item.title}
              </h3>
              <p className="text-charcoal-500 leading-relaxed">
                {item.description}
              </p>

              {/* Hover Accent Line */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-emerald to-gold rounded-full transition-all duration-300 group-hover:w-16" />
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 text-charcoal-600">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald" />
            <span className="text-sm font-medium">Based in Multan</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-charcoal-300" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-gold" />
            <span className="text-sm font-medium">Nationwide Delivery</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-charcoal-300" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald" />
            <span className="text-sm font-medium">For Confident Women</span>
          </div>
        </div>
      </div>
    </section>
  );
}
