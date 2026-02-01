"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { api } from "~/trpc/react";
import { Skeleton } from "~/components/ui/Skeleton";

export function Categories() {
  const { data: categories, isLoading } = api.category.getAll.useQuery();

  if (isLoading) {
    return (
      <section className="section bg-cream">
        <div className="container-custom">
          <div className="text-center mb-12">
            <Skeleton className="h-4 w-24 mx-auto mb-2" />
            <Skeleton className="h-10 w-64 mx-auto mb-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Skeleton className="aspect-[4/3] rounded-sm" />
            <Skeleton className="aspect-[4/3] rounded-sm" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section bg-cream relative">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-emerald-100/30 rounded-full blur-3xl -translate-y-1/2 -ml-32 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 px-2">
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-charcoal-900">
            Browse by Category
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories?.map((category) => (
            <Link
              key={category.id}
              href={`/gallery?category=${category.slug}`}
              className="group relative aspect-[16/10] overflow-hidden bg-charcoal-200"
            >
              {/* Background Image */}
              {category.image && (
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <span className="text-xs uppercase tracking-[0.2em] text-white/80 mb-2 opacity-0 transform translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 delay-100">
                  Collection
                </span>
                <h3 className="font-serif text-4xl md:text-5xl font-light text-white mb-6">
                  {category.name}
                </h3>
                <div className="inline-flex items-center gap-2 text-white border border-white/30 px-6 py-2 rounded-full backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-charcoal-900 hover:border-white">
                  <span className="text-xs uppercase tracking-widest font-medium">Explore</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
