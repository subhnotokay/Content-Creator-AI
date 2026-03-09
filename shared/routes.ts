import { z } from 'zod';
import { insertDonorSchema, insertRequestSchema, insertAboutSchema, insertAdminSchema, donors, requests, about, admins } from './schema';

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
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  auth: {
    login: {
      method: 'POST' as const,
      path: '/api/auth/login' as const,
      input: insertAdminSchema,
      responses: {
        200: z.object({ message: z.string(), user: z.custom<typeof admins.$inferSelect>() }),
        401: errorSchemas.unauthorized,
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/auth/logout' as const,
      responses: {
        200: z.object({ message: z.string() }),
      },
    },
    me: {
      method: 'GET' as const,
      path: '/api/auth/me' as const,
      responses: {
        200: z.custom<typeof admins.$inferSelect>(),
        401: errorSchemas.unauthorized,
      },
    },
  },
  donors: {
    list: {
      method: 'GET' as const,
      path: '/api/donors' as const,
      responses: {
        200: z.array(z.custom<typeof donors.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/donors' as const,
      input: insertDonorSchema,
      responses: {
        201: z.custom<typeof donors.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/donors/:id' as const,
      input: insertDonorSchema.partial().extend({ approved: z.boolean().optional() }),
      responses: {
        200: z.custom<typeof donors.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/donors/:id' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
  requests: {
    list: {
      method: 'GET' as const,
      path: '/api/requests' as const,
      responses: {
        200: z.array(z.custom<typeof requests.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/requests' as const,
      input: insertRequestSchema,
      responses: {
        201: z.custom<typeof requests.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/requests/:id' as const,
      input: insertRequestSchema.partial().extend({ approved: z.boolean().optional() }),
      responses: {
        200: z.custom<typeof requests.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/requests/:id' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
  about: {
    get: {
      method: 'GET' as const,
      path: '/api/about' as const,
      responses: {
        200: z.custom<typeof about.$inferSelect>(),
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/about' as const,
      input: insertAboutSchema.partial(),
      responses: {
        200: z.custom<typeof about.$inferSelect>(),
        400: errorSchemas.validation,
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

export type LoginInput = z.infer<typeof api.auth.login.input>;
export type LoginResponse = z.infer<typeof api.auth.login.responses[200]>;
export type DonorInput = z.infer<typeof api.donors.create.input>;
export type DonorResponse = z.infer<typeof api.donors.create.responses[201]>;
export type RequestInput = z.infer<typeof api.requests.create.input>;
export type RequestResponse = z.infer<typeof api.requests.create.responses[201]>;
export type AboutResponse = z.infer<typeof api.about.get.responses[200]>;
export type ValidationError = z.infer<typeof errorSchemas.validation>;
export type NotFoundError = z.infer<typeof errorSchemas.notFound>;
