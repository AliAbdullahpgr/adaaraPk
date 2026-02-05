import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL ?? "admin@adaarapk.com";
  const password = process.env.ADMIN_PASSWORD ?? "admin123";
  const name = process.env.ADMIN_NAME ?? "AdaaraPk Admin";

  console.log("Creating admin user...");

  // Check if admin already exists
  const existingAdmin = await prisma.admin.findUnique({
    where: { email },
  });

  if (existingAdmin) {
    console.log(`Admin with email ${email} already exists.`);
    console.log("To reset password, delete the admin first or use a different email.");
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const admin = await prisma.admin.create({
    data: {
      email,
      passwordHash: hashedPassword,
      name,
    },
  });

  console.log("Admin created successfully!");
  console.log("----------------------------");
  console.log(`Email: ${email}`);
  console.log(`Password: ${password}`);
  console.log("----------------------------");
  console.log("You can now login at /admin/login");
}

createAdmin()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("Error creating admin:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
