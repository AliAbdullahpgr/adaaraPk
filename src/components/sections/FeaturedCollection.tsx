"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { api } from "~/trpc/react";
import { ProductCard } from "~/components/ui/ProductCard";
import { ProductCardSkeleton } from "~/components/ui/Skeleton";
import { Button } from "~/components/ui/Button";

export function FeaturedCollection() {
  const { data: products, isLoading } = api.product.getFeatured.useQuery();

  return (
    <section className="section bg-cream-50 overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="inline-block text-xs font-medium uppercase tracking-[0.2em] text-emerald-800 mb-4">
              Selected Works
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-charcoal-900">
              Featured Collection
            </h2>
          </div>

          <Link href="/gallery" className="hidden md:block">
            <Button variant="outline" className="border-charcoal-200 hover:bg-charcoal-50">
              View All Products <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Products Grid - Asymmetrical */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 lg:gap-x-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`${index % 2 === 1 ? "lg:translate-y-12" : ""} transition-all duration-500`}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-charcoal-500 py-12">
            No featured products available at the moment.
          </p>
        )}

        <div className="mt-20 text-center md:hidden">
          <Link href="/gallery">
            <Button variant="outline" className="w-full border-charcoal-200 hover:bg-charcoal-50">
              View All Products <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
