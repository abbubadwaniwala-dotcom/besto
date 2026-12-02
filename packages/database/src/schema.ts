import {
  boolean, decimal, integer, jsonb, pgTable, serial, text, timestamp,
  uniqueIndex, varchar,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  authId: varchar("auth_id", { length: 255 }).unique(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  avatarUrl: text("avatar_url"),
  role: varchar("role", { length: 40 }).notNull().default("member"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const categories = pgTable("categories", {
  id: varchar("id", { length: 40 }).primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  group: varchar("group", { length: 100 }).notNull(),
  icon: varchar("icon", { length: 100 }),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const stores = pgTable("stores", {
  id: varchar("id", { length: 64 }).primaryKey(),
  code: varchar("code", { length: 64 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  categoryId: varchar("category_id", { length: 40 }).references(() => categories.id, { onDelete: "set null" }),
  type: varchar("type", { length: 160 }).notNull(),
  address: text("address").notNull(),
  city: varchar("city", { length: 120 }),
  state: varchar("state", { length: 120 }),
  postalCode: varchar("postal_code", { length: 24 }),
  latitude: decimal("latitude", { precision: 10, scale: 7 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 7 }).notNull(),
  phone: varchar("phone", { length: 40 }),
  rating: decimal("rating", { precision: 4, scale: 2 }).notNull().default("0"),
  reviewCount: integer("review_count").notNull().default(0),
  openNow: boolean("open_now").notNull().default(false),
  status: text("status"),
  features: jsonb("features").$type<string[]>().notNull().default([]),
  inventoryReadiness: integer("inventory_readiness").notNull().default(0),
  currentFootfall: integer("current_footfall").notNull().default(0),
  lockerHealth: varchar("locker_health", { length: 40 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const storeHours = pgTable("store_hours", {
  id: serial("id").primaryKey(),
  storeId: varchar("store_id", { length: 64 }).notNull().references(() => stores.id, { onDelete: "cascade" }),
  dayOfWeek: integer("day_of_week").notNull(),
  opensAt: varchar("opens_at", { length: 8 }),
  closesAt: varchar("closes_at", { length: 8 }),
  closed: boolean("closed").notNull().default(false),
}, (table) => [uniqueIndex("store_hours_store_day_idx").on(table.storeId, table.dayOfWeek)]);

export const reviews = pgTable("reviews", {
  id: varchar("id", { length: 64 }).primaryKey(),
  storeId: varchar("store_id", { length: 64 }).notNull().references(() => stores.id, { onDelete: "cascade" }),
  author: varchar("author", { length: 255 }).notNull(),
  rating: decimal("rating", { precision: 4, scale: 2 }).notNull(),
  body: text("body"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const userPreferences = pgTable("user_preferences", {
  userId: integer("user_id").primaryKey().references(() => users.id, { onDelete: "cascade" }),
  emailUpdates: boolean("email_updates").notNull().default(true),
  weeklySummary: boolean("weekly_summary").notNull().default(true),
  compactCards: boolean("compact_cards").notNull().default(false),
  defaultLocation: varchar("default_location", { length: 255 }).notNull().default("Indore"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
