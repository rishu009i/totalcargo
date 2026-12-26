import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./backend/cloudflare/migrations",
  schema: "./backend/cloudflare/schema.ts",
  dialect: "sqlite",
});
