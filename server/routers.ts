import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getFilms,
  getFilmById,
  getUniversities,
  getUniversityById,
  getEditions,
  getEditionByYear,
  getGenres,
  getRatingsByFilm,
  getUserRatingForFilm,
  getUserFavorites,
  isFavorited,
} from "./db";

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

  // Films router
  films: router({
    list: publicProcedure
      .input(
        z.object({
          country: z.string().optional(),
          language: z.string().optional(),
          universityId: z.number().optional(),
          editionId: z.number().optional(),
          search: z.string().optional(),
          limit: z.number().default(20),
          offset: z.number().default(0),
        })
      )
      .query(async ({ input }) => {
        return await getFilms({
          country: input.country,
          language: input.language,
          universityId: input.universityId,
          editionId: input.editionId,
          search: input.search,
          limit: input.limit,
          offset: input.offset,
        });
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return await getFilmById(input);
      }),

    getRatings: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return await getRatingsByFilm(input);
      }),

    getUserRating: protectedProcedure
      .input(z.number())
      .query(async ({ input, ctx }) => {
        return await getUserRatingForFilm(ctx.user.id, input);
      }),

    getFavorites: protectedProcedure
      .query(async ({ ctx }) => {
        return await getUserFavorites(ctx.user.id);
      }),

    isFavorited: protectedProcedure
      .input(z.number())
      .query(async ({ input, ctx }) => {
        return await isFavorited(ctx.user.id, input);
      }),
  }),

  // Universities router
  universities: router({
    list: publicProcedure
      .input(
        z.object({
          limit: z.number().optional(),
        })
      )
      .query(async ({ input }) => {
        return await getUniversities(input.limit);
      }),

    getById: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return await getUniversityById(input);
      }),
  }),

  // Editions router
  editions: router({
    list: publicProcedure
      .input(
        z.object({
          limit: z.number().optional(),
        })
      )
      .query(async ({ input }) => {
        return await getEditions(input.limit);
      }),

    getByYear: publicProcedure
      .input(z.number())
      .query(async ({ input }) => {
        return await getEditionByYear(input);
      }),
  }),

  // Genres router
  genres: router({
    list: publicProcedure
      .query(async () => {
        return await getGenres();
      }),
  }),
});

export type AppRouter = typeof appRouter;
