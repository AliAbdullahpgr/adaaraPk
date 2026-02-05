import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seed...");

  // Clear existing data
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.admin.deleteMany();
  await prisma.siteSettings.deleteMany();

  // Create categories for women's clothing
  const everydayCategory = await prisma.category.create({
    data: {
      name: "Everyday Wear",
      slug: "everyday-wear",
      description: "Comfortable everyday Pakistani wear for women",
      image: "https://placehold.co/600x400/1B4D3E/FDF8F3?text=Everyday+Wear",
    },
  });

  const casualCategory = await prisma.category.create({
    data: {
      name: "Casual Collection",
      slug: "casual-collection",
      description: "Casual and stylish clothing for daily comfort",
      image: "https://placehold.co/600x400/1B4D3E/FDF8F3?text=Casual",
    },
  });

  const formalCategory = await prisma.category.create({
    data: {
      name: "Formal Wear",
      slug: "formal-wear",
      description: "Elegant formal wear for special occasions",
      image: "https://placehold.co/600x400/D4AF37/2D2D2D?text=Formal",
    },
  });

  console.log("Categories created");

  // Create products
  const products = [
    {
      name: "Cotton Comfort Suit",
      slug: "cotton-comfort-suit",
      description:
        "Breathable cotton suit perfect for everyday wear. Comfortable, stylish, and easy to maintain.",
      price: 2500,
      categoryId: everydayCategory.id,
      featured: true,
      inStock: true,
    },
    {
      name: "Classic Lawn Dress",
      slug: "classic-lawn-dress",
      description:
        "Premium lawn fabric dress with elegant print. Ideal for summer and spring seasons.",
      price: 3200,
      categoryId: everydayCategory.id,
      featured: true,
      inStock: true,
    },
    {
      name: "Summer Breeze Kurta",
      slug: "summer-breeze-kurta",
      description:
        "Light and airy kurta perfect for hot summer days. Available in multiple colors.",
      price: 1800,
      categoryId: casualCategory.id,
      featured: true,
      inStock: true,
    },
    {
      name: "Printed Cotton Set",
      slug: "printed-cotton-set",
      description:
        "Beautiful printed cotton 2-piece set. Comfortable for all-day wear.",
      price: 2200,
      categoryId: casualCategory.id,
      featured: false,
      inStock: true,
    },
    {
      name: "Elegant Formal Suit",
      slug: "elegant-formal-suit",
      description:
        "Sophisticated formal suit for special occasions and events.",
      price: 4500,
      categoryId: formalCategory.id,
      featured: true,
      inStock: true,
    },
    {
      name: "Designer Party Wear",
      slug: "designer-party-wear",
      description:
        "Stunning party wear dress with intricate details. Make a statement at any event.",
      price: 5500,
      categoryId: formalCategory.id,
      featured: false,
      inStock: true,
    },
  ];

  for (const product of products) {
    const createdProduct = await prisma.product.create({
      data: product,
    });

    // Add placeholder images
    await prisma.productImage.createMany({
      data: [
        {
          url: `https://placehold.co/600x800/1B4D3E/FDF8F3?text=${encodeURIComponent(product.name)}`,
          alt: product.name,
          order: 0,
          productId: createdProduct.id,
        },
        {
          url: `https://placehold.co/600x800/D4AF37/2D2D2D?text=${encodeURIComponent(product.name + " Detail")}`,
          alt: `${product.name} - Detail`,
          order: 1,
          productId: createdProduct.id,
        },
      ],
    });
  }

  console.log("Products created with images");

  // Create admin user
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@adaarapk.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";
  const hashedPassword = await bcrypt.hash(adminPassword, 12);
  await prisma.admin.create({
    data: {
      email: adminEmail,
      passwordHash: hashedPassword,
      name: "AdaaraPk Admin",
    },
  });

  console.log(`Admin created (email: ${adminEmail})`);

  // Create site settings for AdaaraPk
  await prisma.siteSettings.create({
    data: {
      id: "default",
      siteName: "AdaaraPk",
      tagline: "Comfort · Quality · Honest Pricing",
      whatsapp: "03188539704",
      instagram: "@adaraa.pk",
      facebook: "",
      aboutText:
        "AdaaraPk is a women's clothing brand from Multan, Pakistan. With over 4 years of experience, we provide everyday Pakistani wear that combines comfort, quality, and honest pricing. For confident women who deserve nothing less.",
      heroTitle: "AdaaraPk",
      heroSubtitle: "Everyday Pakistani wear for confident women",
    },
  });

  console.log("Site settings created");
  console.log("Database seed completed successfully!");
  console.log("----------------------------");
  console.log(`Admin Email: ${adminEmail}`);
  console.log(`Admin Password: ${adminPassword}`);
  console.log("----------------------------");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
