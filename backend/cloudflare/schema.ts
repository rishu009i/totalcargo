import { sqliteTable, text, integer, index } from "drizzle-orm/sqlite-core";

export const requests = sqliteTable(
  "requests",
  {
    reference: text("reference").primaryKey(),
    userId: text("user_id"),
    createdAt: integer("created_at").notNull(),
    kind: text("kind").notNull(),
    status: text("status").notNull(),
    details: text("details").notNull(),
  },
  (t) => [index("requests_by_visitor").on(t.userId, t.createdAt)],
);
