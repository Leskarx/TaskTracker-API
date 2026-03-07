import prisma from "../src/config/prisma.js"
import bcrypt from "bcryptjs"

async function main() {

  const hashedPassword = await bcrypt.hash("admin123", 10)

  await prisma.user.upsert({
    where: { email: "admin@test.com" },
    update: {},
    create: {
      email: "admin@test.com",
      password: hashedPassword,
      role: "ADMIN"
    }
  })

  console.log("Admin user created")
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect())