import { eq, and, like, inArray, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, films, universities, editions, genres, ratings, favorites, Film, University, Edition } from "../drizzle/schema";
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

// Film queries
export async function getFilms(filters?: {
  country?: string;
  language?: string;
  universityId?: number;
  editionId?: number;
  search?: string;
  limit?: number;
  offset?: number;
}): Promise<Film[]> {
  const db = await getDb();
  if (!db) return [];

  const conditions = [];
  if (filters?.country) conditions.push(eq(films.country, filters.country));
  if (filters?.language) conditions.push(eq(films.language, filters.language));
  if (filters?.universityId) conditions.push(eq(films.universityId, filters.universityId));
  if (filters?.editionId) conditions.push(eq(films.editionId, filters.editionId));
  if (filters?.search) conditions.push(like(films.title, `%${filters.search}%`));

  let query = db.select().from(films) as any;

  if (conditions.length > 0) {
    query = query.where(and(...conditions));
  }

  if (filters?.limit) query = query.limit(filters.limit);
  if (filters?.offset) query = query.offset(filters.offset);

  return await query;
}

export async function getFilmById(id: number): Promise<Film | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(films).where(eq(films.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

// University queries
export async function getUniversities(limit?: number): Promise<University[]> {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(universities) as any;
  if (limit) query = query.limit(limit);
  return await query;
}

export async function getUniversityById(id: number): Promise<University | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(universities).where(eq(universities.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

// Edition queries
export async function getEditions(limit?: number): Promise<Edition[]> {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(editions).orderBy(desc(editions.year)) as any;
  if (limit) query = query.limit(limit);
  return await query;
}

export async function getEditionByYear(year: number): Promise<Edition | null> {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(editions).where(eq(editions.year, year)).limit(1);
  return result.length > 0 ? result[0] : null;
}

// Genre queries
export async function getGenres() {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(genres);
}

// Rating queries
export async function getRatingsByFilm(filmId: number) {
  const db = await getDb();
  if (!db) return [];

  return await db.select().from(ratings).where(eq(ratings.filmId, filmId));
}

export async function getUserRatingForFilm(userId: number, filmId: number) {
  const db = await getDb();
  if (!db) return null;

  const result = await db.select().from(ratings).where(
    and(eq(ratings.userId, userId), eq(ratings.filmId, filmId))
  ).limit(1);

  return result.length > 0 ? result[0] : null;
}

// Favorite queries
export async function getUserFavorites(userId: number): Promise<Film[]> {
  const db = await getDb();
  if (!db) return [];

  const favs = await db.select().from(favorites).where(eq(favorites.userId, userId));
  const filmIds = favs.map(f => f.filmId);

  if (filmIds.length === 0) return [];

  return await db.select().from(films).where(inArray(films.id, filmIds));
}

export async function isFavorited(userId: number, filmId: number): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  const result = await db.select().from(favorites).where(
    and(eq(favorites.userId, userId), eq(favorites.filmId, filmId))
  ).limit(1);

  return result.length > 0;
}
