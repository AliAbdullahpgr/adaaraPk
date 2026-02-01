"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "~/components/ui/Button";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = prefersReducedMotion
    ? {}
    : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream pt-20">
      {/* Background Elements - removed duplicate noise (body has it globally) */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -right-24 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-24 w-96 h-96 bg-gold-100/30 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Content */}
        <div className="lg:col-span-8 lg:col-start-3 text-center">
          <motion.div
            {...fadeUp}
            transition={prefersReducedMotion ? {} : { duration: 0.6 }}
            className="mb-8"
          >
            <span className="inline-block text-xs md:text-sm font-medium uppercase tracking-[0.3em] text-emerald-800 mb-4 border border-emerald-800/20 px-4 py-1.5 rounded-full">
              Est. 2024 • Rajanpur
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-charcoal-900 leading-[0.9] tracking-tight mb-6">
              <span className="block text-emerald-900">Handcrafted</span>
              <span className="block italic font-light text-gold-600">Perfection</span>
            </h1>
          </motion.div>

          <motion.p
            {...fadeUp}
            transition={prefersReducedMotion ? {} : { duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-charcoal-600 max-w-2xl mx-auto mb-10 font-light leading-relaxed text-balance"
          >
            Discover the timeless elegance of traditional hand-embroidery.
            Each piece is a masterpiece, woven with history and crafted for the modern soul.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={prefersReducedMotion ? {} : { duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/gallery">
              <Button className="h-12 px-8 text-sm uppercase tracking-widest bg-charcoal-900 text-white hover:bg-emerald-900 w-full sm:w-auto">
                Shop Collection
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" className="h-12 px-8 text-sm uppercase tracking-widest border-charcoal-200 hover:bg-charcoal-50 w-full sm:w-auto group">
                Our Story <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={prefersReducedMotion ? {} : { delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-charcoal-500">Scroll</span>
        <div className="w-px h-12 bg-charcoal-300" />
      </motion.div>
    </section>
  );
}

