import { z } from "zod";
import { images } from "./schema";

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  images: {
    list: {
      method: "GET" as const,
      path: "/api/images",
      responses: {
        200: z.array(z.custom<typeof images.$inferSelect>()),
      },
    },
    upload: {
      method: "POST" as const,
      path: "/api/images",
      // Input is multipart/form-data, handled by multer, so we don't strict parse body here with Zod
      responses: {
        201: z.custom<typeof images.$inferSelect>(),
        500: errorSchemas.internal,
      },
    },
    delete: {
      method: "DELETE" as const,
      path: "/api/images/:id",
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
