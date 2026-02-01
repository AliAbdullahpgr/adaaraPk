import Image from "next/image";
import Link from "next/link";
import { formatPrice, cn } from "~/lib/utils";
import { type ProductWithThumbnail } from "~/types";

interface ProductCardProps {
  product: ProductWithThumbnail;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const thumbnailUrl =
    product.images[0]?.url ??
    `https://placehold.co/400x500/1B4D3E/FDF8F3?text=${encodeURIComponent(product.name)}`;

  return (
    <Link href={`/product/${product.slug}`} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 rounded-sm">
      <div
        className={cn(
          "group relative h-full flex flex-col gap-3",
          className
        )}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream-100">
          <Image
            src={thumbnailUrl}
            alt={product.images[0]?.alt ?? product.name}
            fill
            loading="lazy"
            className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />

          {/* Overlay Gradient on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Badges */}
          <div className="absolute top-0 left-0 p-3 flex flex-col gap-2">
            {product.featured && (
              <span className="inline-block bg-white/90 backdrop-blur-sm px-2 py-1 text-[10px] uppercase tracking-widest font-medium text-charcoal-900">
                Featured
              </span>
            )}
            {!product.inStock && (
              <span className="inline-block bg-charcoal-900/90 backdrop-blur-sm px-2 py-1 text-[10px] uppercase tracking-widest font-medium text-white">
                Sold Out
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center space-y-1 pt-2">
          <p className="text-[10px] uppercase tracking-widest text-charcoal-500 group-hover:text-emerald-700 transition-colors">
            {product.category.name}
          </p>
          <h3 className="font-serif text-lg text-charcoal-900 line-clamp-1 group-hover:text-emerald-900 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm font-medium text-charcoal-600 font-sans">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
    </Link>
  );
}
