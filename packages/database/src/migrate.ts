import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";

const connectionString =
  process.env.DATABASE_URL ??
  "postgresql://postgres.tbdkwiyqzaiwlgroaaqa:tomatoman@4658@aws-1-ap-south-1.pooler.supabase.com:5432/postgres";

if (!connectionString) throw new Error("DATABASE_URL is required");

const client = postgres(connectionString, { max: 1 });
await migrate(drizzle(client), { migrationsFolder: "./drizzle" });
await client.end();
