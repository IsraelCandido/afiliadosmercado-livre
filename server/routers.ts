import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { getProducts, getProductById, recordClick, getClicksByProduct, getCategories, getBanners, getAffiliateByUserId, createAffiliate, getActiveFlashOffers } from "./db";
import { eq } from "drizzle-orm";
import { products, categories, banners, clicks, affiliates, flashOffers } from "../drizzle/schema";

// Admin procedure - only allows admin users
const adminProcedure = protectedProcedure.use(async ({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new Error("FORBIDDEN");
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Products
  products: router({
    list: publicProcedure
      .input(z.object({
        categoryId: z.number().optional(),
        featured: z.boolean().optional(),
        search: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
        const prods = await getProducts({ categoryId: input?.categoryId, featured: input?.featured });
        if (input?.search) {
          return prods.filter(p => p.title.toLowerCase().includes(input.search!.toLowerCase()));
        }
        return prods;
      }),
    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => getProductById(input)),
    create: adminProcedure
      .input(z.object({
        title: z.string(),
        subtitle: z.string().optional(),
        description: z.string().optional(),
        fullDescription: z.string().optional(),
        categoryId: z.number(),
        imageUrl: z.string().optional(),
        originalPrice: z.string(),
        promotionalPrice: z.string(),
        affiliateLink: z.string(),
        tags: z.string().optional(),
        featured: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        const result = await db.insert(products).values({
          ...input,
          originalPrice: input.originalPrice as any,
          promotionalPrice: input.promotionalPrice as any,
        });
        return result;
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        subtitle: z.string().optional(),
        description: z.string().optional(),
        fullDescription: z.string().optional(),
        categoryId: z.number().optional(),
        imageUrl: z.string().optional(),
        originalPrice: z.string().optional(),
        promotionalPrice: z.string().optional(),
        affiliateLink: z.string().optional(),
        tags: z.string().optional(),
        featured: z.boolean().optional(),
        active: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        const { id, ...data } = input;
        return db.update(products).set(data).where(eq(products.id, id));
      }),
    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        return db.update(products).set({ active: false }).where(eq(products.id, input));
      }),
  }),

  // Categories
  categories: router({
    list: publicProcedure.query(async () => getCategories()),
    create: adminProcedure
      .input(z.object({
        name: z.string(),
        slug: z.string(),
        description: z.string().optional(),
        icon: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        return db.insert(categories).values(input);
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        slug: z.string().optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        active: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        const { id, ...data } = input;
        return db.update(categories).set(data).where(eq(categories.id, id));
      }),
    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        return db.update(categories).set({ active: false }).where(eq(categories.id, input));
      }),
  }),

  // Banners
  banners: router({
    list: publicProcedure
      .input(z.string().optional())
      .query(async ({ input }) => getBanners(input || undefined)),
    create: adminProcedure
      .input(z.object({
        title: z.string(),
        subtitle: z.string().optional(),
        imageUrl: z.string(),
        link: z.string().optional(),
        position: z.enum(['hero', 'secondary', 'promotional']),
        order: z.number().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        return db.insert(banners).values(input);
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        subtitle: z.string().optional(),
        imageUrl: z.string().optional(),
        link: z.string().optional(),
        position: z.enum(['hero', 'secondary', 'promotional']).optional(),
        order: z.number().optional(),
        active: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        const { id, ...data } = input;
        return db.update(banners).set(data).where(eq(banners.id, id));
      }),
    delete: adminProcedure
      .input(z.number())
      .mutation(async ({ input }) => {
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        return db.update(banners).set({ active: false }).where(eq(banners.id, input));
      }),
  }),

  // Clicks
  clicks: router({
    record: publicProcedure
      .input(z.object({
        productId: z.number(),
        affiliateId: z.number().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        await recordClick({
          productId: input.productId,
          affiliateId: input.affiliateId,
          userId: ctx.user?.id,
          ipAddress: (ctx.req as any).ip || '',
          userAgent: (ctx.req.headers['user-agent'] as string) || '',
          referrer: (ctx.req.headers['referer'] as string) || '',
        });
        return { success: true };
      }),
    getByProduct: publicProcedure
      .input(z.number())
      .query(async ({ input }) => getClicksByProduct(input)),
  }),

  // Affiliates
  affiliates: router({
    getMe: protectedProcedure.query(async ({ ctx }) => {
      return getAffiliateByUserId(ctx.user.id);
    }),
    createMe: protectedProcedure.mutation(async ({ ctx }) => {
      const existing = await getAffiliateByUserId(ctx.user.id);
      if (existing) return existing;
      const code = `aff_${ctx.user.id}_${Date.now()}`;
      return createAffiliate({
        userId: ctx.user.id,
        affiliateCode: code,
      });
    }),
  }),

  // Flash Offers
  flashOffers: router({
    getActive: publicProcedure.query(async () => getActiveFlashOffers()),
  }),
});

export type AppRouter = typeof appRouter;
