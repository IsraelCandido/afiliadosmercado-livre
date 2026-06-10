import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean, bigint } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Categories
export const categories = mysqlTable("categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  icon: varchar("icon", { length: 255 }),
  order: int("order").default(0),
  active: boolean("active").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Category = typeof categories.$inferSelect;
export type InsertCategory = typeof categories.$inferInsert;

// Products
export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  subtitle: varchar("subtitle", { length: 255 }),
  description: text("description"),
  fullDescription: text("fullDescription"),
  categoryId: int("categoryId").notNull(),
  imageUrl: varchar("imageUrl", { length: 500 }),
  originalPrice: decimal("originalPrice", { precision: 10, scale: 2 }).notNull(),
  promotionalPrice: decimal("promotionalPrice", { precision: 10, scale: 2 }).notNull(),
  affiliateLink: varchar("affiliateLink", { length: 500 }).notNull(),
  tags: text("tags"),
  featured: boolean("featured").default(false),
  rating: decimal("rating", { precision: 3, scale: 1 }).default("0"),
  clickCount: int("clickCount").default(0),
  active: boolean("active").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

// Flash Offers (Ofertas Relâmpago)
export const flashOffers = mysqlTable("flashOffers", {
  id: int("id").autoincrement().primaryKey(),
  productId: int("productId").notNull(),
  startDate: timestamp("startDate").notNull(),
  endDate: timestamp("endDate").notNull(),
  originalPrice: decimal("originalPrice", { precision: 10, scale: 2 }).notNull(),
  promotionalPrice: decimal("promotionalPrice", { precision: 10, scale: 2 }).notNull(),
  promotionalText: varchar("promotionalText", { length: 255 }),
  active: boolean("active").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type FlashOffer = typeof flashOffers.$inferSelect;
export type InsertFlashOffer = typeof flashOffers.$inferInsert;

// Banners
export const banners = mysqlTable("banners", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  subtitle: varchar("subtitle", { length: 255 }),
  imageUrl: varchar("imageUrl", { length: 500 }).notNull(),
  link: varchar("link", { length: 500 }),
  position: mysqlEnum("position", ["hero", "secondary", "promotional"]).default("secondary"),
  order: int("order").default(0),
  active: boolean("active").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Banner = typeof banners.$inferSelect;
export type InsertBanner = typeof banners.$inferInsert;

// Clicks (Rastreamento de cliques)
export const clicks = mysqlTable("clicks", {
  id: bigint("id", { mode: "number" }).autoincrement().primaryKey(),
  productId: int("productId").notNull(),
  affiliateId: int("affiliateId"),
  userId: int("userId"),
  ipAddress: varchar("ipAddress", { length: 45 }),
  userAgent: text("userAgent"),
  referrer: varchar("referrer", { length: 500 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Click = typeof clicks.$inferSelect;
export type InsertClick = typeof clicks.$inferInsert;

// Affiliates (Afiliados)
export const affiliates = mysqlTable("affiliates", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  affiliateCode: varchar("affiliateCode", { length: 50 }).notNull().unique(),
  commissionRate: decimal("commissionRate", { precision: 5, scale: 2 }).default("5.00"),
  totalClicks: int("totalClicks").default(0),
  totalCommission: decimal("totalCommission", { precision: 12, scale: 2 }).default("0.00"),
  active: boolean("active").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Affiliate = typeof affiliates.$inferSelect;
export type InsertAffiliate = typeof affiliates.$inferInsert;

// Relations
export const productsRelations = relations(products, ({ one, many }) => ({
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id],
  }),
  flashOffers: many(flashOffers),
  clicks: many(clicks),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  products: many(products),
}));

export const flashOffersRelations = relations(flashOffers, ({ one }) => ({
  product: one(products, {
    fields: [flashOffers.productId],
    references: [products.id],
  }),
}));

export const clicksRelations = relations(clicks, ({ one }) => ({
  product: one(products, {
    fields: [clicks.productId],
    references: [products.id],
  }),
  affiliate: one(affiliates, {
    fields: [clicks.affiliateId],
    references: [affiliates.id],
  }),
  user: one(users, {
    fields: [clicks.userId],
    references: [users.id],
  }),
}));

export const affiliatesRelations = relations(affiliates, ({ one, many }) => ({
  user: one(users, {
    fields: [affiliates.userId],
    references: [users.id],
  }),
  clicks: many(clicks),
}));

export const usersRelations = relations(users, ({ many }) => ({
  affiliate: many(affiliates),
  clicks: many(clicks),
}));