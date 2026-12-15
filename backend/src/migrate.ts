// src/migrate.ts
import { promises as fs } from "fs";
import { Client } from "pg";
import path from "path";
import dotenv from "dotenv";

// Load .env (if present)
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const DB_URL = process.env.DATABASE_URL;
if (!DB_URL) {
  console.error("❌ DATABASE_URL is not set in .env");
  process.exit(1);
}

async function runSQLFile(filePath: string, client: Client) {
  const sql = await fs.readFile(filePath, "utf-8");
  await client.query(sql);
  console.log(`✅ Executed ${path.basename(filePath)}`);
}

async function main() {
  const client = new Client({ connectionString: DB_URL });
  await client.connect();

  const migrationsDir = path.resolve(__dirname, "../migrations");
  const files = [
    "001_create_users.sql",
    "002_create_estimates.sql",
    "003_create_estimate_templates.sql",
  ];
  for (const file of files) {
    const fullPath = path.join(migrationsDir, file);
    await runSQLFile(fullPath, client);
  }
  await client.end();
  console.log("All migrations applied successfully.");
}

main().catch((err) => {
  console.error("❌ Migration error:", err);
  process.exit(1);
});
