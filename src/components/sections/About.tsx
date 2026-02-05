import Image from "next/image";
import { MapPin, Clock, Heart, Truck } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-gradient-to-br from-cream via-white to-cream/50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-emerald/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/rajanpur.jpg"
                alt="AdaaraPk - Women's clothing from Multan"
                fill
                className="object-cover"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald/20 to-transparent" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-8 -right-8 w-56 h-56 bg-gradient-to-br from-gold/20 to-gold/5 rounded-3xl -z-10" />
            <div className="absolute -top-8 -left-8 w-40 h-40 border-4 border-emerald/10 rounded-3xl -z-10" />

            {/* Experience Badge */}
            <div className="absolute bottom-6 -right-4 lg:right-6 bg-white rounded-2xl shadow-xl p-5 text-center border border-charcoal/5">
              <div className="flex items-center justify-center w-12 h-12 bg-emerald/10 rounded-full mx-auto mb-2">
                <Clock className="w-6 h-6 text-emerald" />
              </div>
              <span className="block text-4xl font-bold text-emerald">4+</span>
              <span className="text-sm text-charcoal-500 font-medium">Years of<br />Experience</span>
            </div>

            {/* Location Badge */}
            <div className="absolute top-6 -left-4 lg:left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-charcoal/5">
              <div className="flex items-center justify-center w-10 h-10 bg-gold/10 rounded-full">
                <MapPin className="w-5 h-5 text-gold" />
              </div>
              <div>
                <span className="block text-sm font-semibold text-charcoal">Multan</span>
                <span className="text-xs text-charcoal-500">Pakistan</span>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="order-1 lg:order-2">
            <span className="inline-block px-4 py-1.5 bg-emerald/10 text-emerald rounded-full text-sm font-medium uppercase tracking-wider mb-4">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-6 leading-tight">
              From Multan,<br />
              <span className="text-emerald">For Confident Women</span>
            </h2>

            <div className="space-y-5 text-charcoal-600 text-lg leading-relaxed">
              <p>
                <span className="font-semibold text-charcoal">AdaaraPk</span> is a women's clothing brand
                born in the heart of Multan, Pakistan. With over <span className="font-semibold text-emerald">4 years of experience</span>,
                we've been dedicated to providing everyday Pakistani wear that combines comfort,
                quality, and style.
              </p>
              <p>
                We believe every woman deserves clothing that makes her feel confident without
                compromising on comfort or breaking the bank. That's our promise — beautiful,
                quality clothing at honest prices.
              </p>
              <p>
                From casual everyday wear to elegant pieces for special occasions, our
                collection is designed for the modern Pakistani woman who values both
                tradition and contemporary style.
              </p>
            </div>

            {/* Values Grid */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border border-charcoal/5 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="flex items-center justify-center w-12 h-12 bg-emerald/10 rounded-xl">
                  <Heart className="w-6 h-6 text-emerald" />
                </div>
                <div>
                  <span className="block text-2xl font-bold text-charcoal">100%</span>
                  <span className="text-sm text-charcoal-500">Quality Fabric</span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border border-charcoal/5 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="flex items-center justify-center w-12 h-12 bg-gold/10 rounded-xl">
                  <span className="text-gold font-bold text-lg">PKR</span>
                </div>
                <div>
                  <span className="block text-2xl font-bold text-charcoal">Honest</span>
                  <span className="text-sm text-charcoal-500">Pricing</span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border border-charcoal/5 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="flex items-center justify-center w-12 h-12 bg-emerald/10 rounded-xl">
                  <Truck className="w-6 h-6 text-emerald" />
                </div>
                <div>
                  <span className="block text-2xl font-bold text-charcoal">Nationwide</span>
                  <span className="text-sm text-charcoal-500">Delivery</span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-white rounded-2xl shadow-sm border border-charcoal/5 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
                <div className="flex items-center justify-center w-12 h-12 bg-gold/10 rounded-xl">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <span className="block text-2xl font-bold text-charcoal">4+</span>
                  <span className="text-sm text-charcoal-500">Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
