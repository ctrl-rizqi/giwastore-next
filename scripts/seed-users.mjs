import "dotenv/config";
import { randomBytes, scryptSync } from "node:crypto";
import postgres from "postgres";

const connectionString =
  process.env.DATABASE_URL ?? "postgres://postgres:postgres@localhost:5432/giwastore";

const sql = postgres(connectionString);

const KEY_LENGTH = 64;

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, KEY_LENGTH).toString("hex");

  return `${salt}:${hash}`;
}

const seedUsers = [
  {
    name: "System Admin",
    email: process.env.ADMIN_EMAIL ?? "admin@giwastore.local",
    password: process.env.ADMIN_PASSWORD ?? "admin12345",
    role: "admin",
  },
  {
    name: "Default Customer",
    email: process.env.CUSTOMER_EMAIL ?? "customer@giwastore.local",
    password: process.env.CUSTOMER_PASSWORD ?? "customer12345",
    role: "customer",
  },
];

async function run() {
  for (const entry of seedUsers) {
    const passwordHash = hashPassword(entry.password);

    await sql`
      INSERT INTO users (name, email, password_hash, role)
      VALUES (${entry.name}, ${entry.email}, ${passwordHash}, ${entry.role})
      ON CONFLICT (email)
      DO UPDATE SET
        name = EXCLUDED.name,
        password_hash = EXCLUDED.password_hash,
        role = EXCLUDED.role,
        updated_at = NOW();
    `;

    console.log(`Upserted ${entry.role}: ${entry.email}`);
  }

  await sql.end();
}

run().catch(async (error) => {
  console.error("Failed seeding users", error);
  await sql.end();
  process.exit(1);
});
