const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient({
  log: ["query", "info", "warn", "error"],
});

async function main() {
  console.log("Attempting to connect with Prisma...");
  try {
    await prisma.$connect();
    console.log("Successfully connected to the database!");
  } catch (e) {
    console.error("Connection failed!");
    console.error("Error code:", e.code);
    console.error("Error message:", e.message);
    console.error("Full error:", JSON.stringify(e, null, 2));
  } finally {
    await prisma.$disconnect();
  }
}

main();
