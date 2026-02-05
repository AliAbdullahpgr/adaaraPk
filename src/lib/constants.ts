// Brand Colors
export const COLORS = {
  emerald: "#1B4D3E",
  gold: "#D4AF37",
  terracotta: "#C75B39",
  cream: "#FDF8F3",
  charcoal: "#2D2D2D",
} as const;

// Contact Information
export const CONTACT = {
  whatsapp: "03188539704",
  phone: "03188539704",
  instagram: "@adaraa.pk",
  instagramUrl: "https://www.instagram.com/adaraa.pk?utm_source=qr&igsh=anl4azAybWc3NWJn",
  location: "Multan, Pakistan",
} as const;

// Site Information
export const SITE = {
  name: "AdaaraPk",
  tagline: "Comfort · Quality · Honest Pricing",
  description:
    "Everyday Pakistani wear for confident women. Comfort, quality, and honest pricing with nationwide delivery.",
  url: "https://adaarapk.com",
} as const;

// Navigation Links
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Collection" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
] as const;

// Admin Navigation Links
export const ADMIN_NAV_LINKS = [
  { href: "/admin", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/products", label: "Products", icon: "Package" },
  { href: "/admin/categories", label: "Categories", icon: "FolderTree" },
  { href: "/admin/settings", label: "Settings", icon: "Settings" },
] as const;

// Why Choose Us Items
export const WHY_CHOOSE_US = [
  {
    icon: "Sparkles",
    title: "Premium Comfort",
    description: "Soft, breathable fabrics perfect for everyday Pakistani wear",
  },
  {
    icon: "BadgeCheck",
    title: "Quality Assured",
    description: "Carefully crafted with attention to every detail",
  },
  {
    icon: "Tag",
    title: "Honest Pricing",
    description: "No hidden costs - what you see is what you pay",
  },
  {
    icon: "Truck",
    title: "Nationwide Delivery",
    description: "Fast & reliable delivery across all of Pakistan",
  },
] as const;

// How to Order Steps
export const ORDER_STEPS = [
  {
    step: 1,
    title: "Browse",
    description: "Explore our collection of everyday wear",
    icon: "Search",
  },
  {
    step: 2,
    title: "Contact Us",
    description: "Reach out via WhatsApp or Instagram",
    icon: "MessageCircle",
  },
  {
    step: 3,
    title: "Delivered",
    description: "Receive your order anywhere in Pakistan",
    icon: "Package",
  },
] as const;
