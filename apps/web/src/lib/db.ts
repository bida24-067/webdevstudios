import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "@/schema";

export function createDbClient() {
  const url = process.env.D1_DATABASE_URL;
  const token = process.env.D1_DATABASE_TOKEN;

  if (!url || !token) {
    throw new Error("D1_DATABASE_URL and D1_DATABASE_TOKEN must be set");
  }

  const client = createClient({ url, authToken: token });
  return drizzle(client, { schema });
}

export type DbClient = ReturnType<typeof createDbClient>;
