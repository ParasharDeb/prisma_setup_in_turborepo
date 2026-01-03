import { config } from "dotenv";
import { resolve } from "path";

// Try to load .env from project root (two levels up from packages/db)
// Also try current directory and parent directories as fallback
const envPath = resolve(__dirname, "../../.env");
const result = config({ path: envPath });

// If not found, try loading from current working directory
if (result.error && !process.env.DATABASE_URL) {
  config();
}

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    'DATABASE_URL environment variable is required. Please set it in your .env file or environment variables.'
  );
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

