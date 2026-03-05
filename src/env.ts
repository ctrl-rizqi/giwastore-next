import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z
    .string()
    .min(1)
    .default("postgres://postgres:postgres@localhost:5432/giwastore"),
  AUTH_SECRET: z.string().min(1).default("dev-only-secret-change-me"),
  AUTH_URL: z.string().url().optional(),
  NEXTAUTH_SECRET: z.string().min(1).optional(),
  NEXTAUTH_URL: z.string().url().optional(),
  ADMIN_EMAIL: z.string().email().optional(),
  ADMIN_PASSWORD: z.string().min(8).optional(),
  CUSTOMER_EMAIL: z.string().email().optional(),
  CUSTOMER_PASSWORD: z.string().min(8).optional(),
});

export const env = envSchema.parse({
  ...process.env,
  NODE_ENV: process.env.NODE_ENV ?? "development",
  AUTH_SECRET: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  AUTH_URL: process.env.AUTH_URL ?? process.env.NEXTAUTH_URL,
});

export type Env = typeof env;
