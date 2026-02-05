"use client";

import { Package, ShoppingBag, Star, PackageX, Plus, Settings, FolderTree, TrendingUp } from "lucide-react";
import { api } from "~/trpc/react";
import { StatsCard } from "~/components/admin/StatsCard";
import { Skeleton } from "~/components/ui/Skeleton";

export default function AdminDashboard() {
  const { data: stats, isLoading } = api.product.getStats.useQuery();

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-charcoal">Dashboard</h1>
          <p className="text-charcoal-500 mt-1">Welcome back to AdaaraPk Admin</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const totalInStock = (stats?.total ?? 0) - (stats?.outOfStock ?? 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-charcoal">Dashboard</h1>
          <p className="text-charcoal-500 mt-1">Welcome back to AdaaraPk Admin</p>
        </div>
        <a
          href="/admin/products/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald to-emerald-600 text-white rounded-xl font-medium shadow-lg shadow-emerald/25 hover:shadow-xl hover:shadow-emerald/30 transition-all duration-300"
        >
          <Plus className="h-5 w-5" />
          Add Product
        </a>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Products"
          value={stats?.total ?? 0}
          icon={<Package className="h-6 w-6" />}
          color="emerald"
        />
        <StatsCard
          title="In Stock"
          value={totalInStock}
          icon={<ShoppingBag className="h-6 w-6" />}
          color="gold"
        />
        <StatsCard
          title="Featured"
          value={stats?.featured ?? 0}
          icon={<Star className="h-6 w-6" />}
          color="purple"
        />
        <StatsCard
          title="Out of Stock"
          value={stats?.outOfStock ?? 0}
          icon={<PackageX className="h-6 w-6" />}
          color={stats?.outOfStock && stats.outOfStock > 0 ? "red" : "gray"}
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald/10 flex items-center justify-center">
            <TrendingUp className="h-5 w-5 text-emerald" />
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              Quick Actions
            </h2>
            <p className="text-sm text-charcoal-500">Manage your store</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="/admin/products/new"
            className="group flex items-center gap-4 p-5 rounded-xl border border-charcoal/5 bg-gradient-to-br from-emerald/5 to-transparent hover:from-emerald/10 hover:border-emerald/20 transition-all duration-300"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald text-white shadow-lg shadow-emerald/25 group-hover:scale-110 transition-transform duration-300">
              <Plus className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-charcoal">Add Product</p>
              <p className="text-sm text-charcoal-500">Create new listing</p>
            </div>
          </a>

          <a
            href="/admin/products"
            className="group flex items-center gap-4 p-5 rounded-xl border border-charcoal/5 bg-gradient-to-br from-gold/5 to-transparent hover:from-gold/10 hover:border-gold/20 transition-all duration-300"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-charcoal shadow-lg shadow-gold/25 group-hover:scale-110 transition-transform duration-300">
              <Package className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-charcoal">Products</p>
              <p className="text-sm text-charcoal-500">Manage inventory</p>
            </div>
          </a>

          <a
            href="/admin/categories"
            className="group flex items-center gap-4 p-5 rounded-xl border border-charcoal/5 bg-gradient-to-br from-purple-500/5 to-transparent hover:from-purple-500/10 hover:border-purple-500/20 transition-all duration-300"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500 text-white shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform duration-300">
              <FolderTree className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-charcoal">Categories</p>
              <p className="text-sm text-charcoal-500">Organize products</p>
            </div>
          </a>

          <a
            href="/admin/settings"
            className="group flex items-center gap-4 p-5 rounded-xl border border-charcoal/5 bg-gradient-to-br from-charcoal/5 to-transparent hover:from-charcoal/10 hover:border-charcoal/20 transition-all duration-300"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-charcoal text-white shadow-lg shadow-charcoal/25 group-hover:scale-110 transition-transform duration-300">
              <Settings className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-charcoal">Settings</p>
              <p className="text-sm text-charcoal-500">Store configuration</p>
            </div>
          </a>
        </div>
      </div>

      {/* Brand Info */}
      <div className="bg-gradient-to-r from-emerald to-emerald-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl font-bold">AdaaraPk</h3>
            <p className="text-white/80 text-sm mt-1">Women's Clothing Brand • Multan, Pakistan</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="text-center">
              <p className="font-bold text-2xl">{stats?.total ?? 0}</p>
              <p className="text-white/70">Products</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center">
              <p className="font-bold text-2xl">{stats?.featured ?? 0}</p>
              <p className="text-white/70">Featured</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
