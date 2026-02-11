import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";

const sqlite = new Database(process.env.DATABASE_URL?.replace("file:", "") || "sqlite.db");

// Singleton pattern for dev mode
declare global {
  // eslint-disable-next-line no-var
  var db: ReturnType<typeof drizzle<typeof schema>> | undefined;
}

export const db = global.db || drizzle(sqlite, { schema });

if (process.env.NODE_ENV !== "production") {
  global.db = db;
}
