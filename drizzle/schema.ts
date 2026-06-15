import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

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

export const editions = mysqlTable("editions", {
  id: int("id").autoincrement().primaryKey(),
  year: int("year").notNull().unique(),
  theme: varchar("theme", { length: 255 }).notNull(),
  trailerUrl: text("trailerUrl"),
  catalogPdfUrl: text("catalogPdfUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Edition = typeof editions.$inferSelect;
export type InsertEdition = typeof editions.$inferInsert;

export const universities = mysqlTable("universities", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  department: varchar("department", { length: 255 }),
  logo: text("logo"),
  website: text("website"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type University = typeof universities.$inferSelect;
export type InsertUniversity = typeof universities.$inferInsert;

export const genres = mysqlTable("genres", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
});

export type Genre = typeof genres.$inferSelect;
export type InsertGenre = typeof genres.$inferInsert;

export const films = mysqlTable("films", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  synopsis: text("synopsis"),
  videoUrl: text("videoUrl").notNull(),
  director: varchar("director", { length: 255 }).notNull(),
  universityId: int("universityId").notNull(),
  editionId: int("editionId").notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  language: varchar("language", { length: 50 }).notNull(),
  duration: int("duration"), // in seconds
  thumbnail: text("thumbnail"),
  consentValid: int("consentValid").default(1), // 1 = valid, 0 = expired
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Film = typeof films.$inferSelect;
export type InsertFilm = typeof films.$inferInsert;

export const filmGenres = mysqlTable("filmGenres", {
  filmId: int("filmId").notNull(),
  genreId: int("genreId").notNull(),
});

export const ratings = mysqlTable("ratings", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  filmId: int("filmId").notNull(),
  overallRating: int("overallRating"), // 1-5
  lightRating: int("lightRating"), // 1-5
  soundRating: int("soundRating"), // 1-5
  editingRating: int("editingRating"), // 1-5
  comment: text("comment"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Rating = typeof ratings.$inferSelect;
export type InsertRating = typeof ratings.$inferInsert;

export const favorites = mysqlTable("favorites", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  filmId: int("filmId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Favorite = typeof favorites.$inferSelect;
export type InsertFavorite = typeof favorites.$inferInsert;