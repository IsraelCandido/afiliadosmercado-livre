import { eq, and, lte, gte } from "drizzle-orm";
import { categories, products, clicks, banners, affiliates, flashOffers } from "../drizzle/schema";
import type { InsertClick, InsertAffiliate } from "../drizzle/schema";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Categories
export async function getCategories() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(categories).where(eq(categories.active, true)).orderBy(categories.order);
}

export async function getCategoryBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(categories).where(eq(categories.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Products
export async function getProducts(filters?: { categoryId?: number; featured?: boolean }) {
  const db = await getDb();
  if (!db) return [];
  const conditions = [eq(products.active, true)];
  if (filters?.categoryId) {
    conditions.push(eq(products.categoryId, filters.categoryId));
  }
  if (filters?.featured) {
    conditions.push(eq(products.featured, true));
  }
  return db.select().from(products).where(and(...conditions));
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Clicks
export async function recordClick(data: InsertClick) {
  const db = await getDb();
  if (!db) return;
  await db.insert(clicks).values(data);
  // Update product click count
  if (data.productId) {
    const product = await getProductById(data.productId);
    if (product) {
      await db.update(products).set({ clickCount: (product.clickCount || 0) + 1 }).where(eq(products.id, data.productId));
    }
  }
}

export async function getClicksByProduct(productId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(clicks).where(eq(clicks.productId, productId));
}

// Banners
export async function getBanners(position?: string) {
  const db = await getDb();
  if (!db) return [];
  const conditions = [eq(banners.active, true)];
  if (position) {
    conditions.push(eq(banners.position, position as any));
  }
  return db.select().from(banners).where(and(...conditions)).orderBy(banners.order);
}

// Affiliates
export async function getAffiliateByUserId(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(affiliates).where(eq(affiliates.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createAffiliate(data: InsertAffiliate) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(affiliates).values(data);
  return result;
}

// Flash Offers
export async function getActiveFlashOffers() {
  const db = await getDb();
  if (!db) return [];
  const now = new Date();
  return db.select().from(flashOffers).where(and(eq(flashOffers.active, true), lte(flashOffers.startDate, now), gte(flashOffers.endDate, now)));
}
