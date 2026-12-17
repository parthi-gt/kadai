import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

// price is in paise: 1499900 = ₹14,999
const products = [
  { name: "Nova X5 Smartphone", category: "Mobile", description: "6.5 inch display, 128 GB storage", price: 1499900, image: "/images/phone.jpg", stock: 20 },
  { name: "AeroBook 14 Laptop", category: "Laptop", description: "14 inch, 16 GB RAM, 512 GB SSD", price: 5499900, image: "/images/laptop.jpg", stock: 10 },
  { name: "Pulse Wireless Earbuds", category: "Electronics", description: "Bluetooth earbuds with charging case", price: 199900, image: "/images/earbuds.jpg", stock: 50 },
  { name: "Orbit Smartwatch", category: "Electronics", description: "Heart rate and step tracking", price: 349900, image: "/images/watch.jpg", stock: 30 },
  { name: "Volt 20000 Power Bank", category: "Electronics", description: "20000 mAh with fast charging", price: 179900, image: "/images/powerbank.jpg", stock: 40 },
];

async function main() {
  await prisma.product.deleteMany();
  await prisma.product.createMany({ data: products });
  console.log(`Added ${products.length} products`);
}

main().finally(() => prisma.$disconnect());