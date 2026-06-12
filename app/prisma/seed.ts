import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const alex = await prisma.user.upsert({
    where: { email: "alex@example.com" },
    update: {},
    create: { name: "Alex", email: "alex@example.com" },
  });
  const sam = await prisma.user.upsert({
    where: { email: "sam@example.com" },
    update: {},
    create: { name: "Sam", email: "sam@example.com" },
  });

  await prisma.task.createMany({
    data: [
      { title: "Set up Docker Compose", status: "DONE", assigneeId: alex.id },
      { title: "Scaffold Next.js app", status: "IN_PROGRESS", assigneeId: sam.id },
      { title: "Design database schema", status: "TODO", assigneeId: alex.id },
      { title: "Write Prisma migrations", status: "TODO" },
    ],
  });

  console.log("Seeded ✓");
}

main().catch(console.error).finally(() => prisma.$disconnect());