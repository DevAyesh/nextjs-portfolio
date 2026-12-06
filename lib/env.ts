import { z } from "zod";

const DEFAULT_SITE_URL = "https://portfolio-six-sand-83.vercel.app";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z
    .string()
    .trim()
    .optional()
    .transform((val) => {
      if (!val) return DEFAULT_SITE_URL;
      try {
        return new URL(val).toString().replace(/\/$/, "");
      } catch {
        return DEFAULT_SITE_URL;
      }
    }),
  NEXT_PUBLIC_ENABLE_3D: z
    .string()
    .optional()
    .transform((val) => val === "true"),
});

export const publicEnv = publicEnvSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_ENABLE_3D: process.env.NEXT_PUBLIC_ENABLE_3D,
});

export const siteUrl = publicEnv.NEXT_PUBLIC_SITE_URL;

const serverEnvSchema = z.object({
  SMTP_HOST: z.string().min(1, "SMTP_HOST is required"),
  SMTP_PORT: z.coerce.number().int().positive().default(587),
  SMTP_USER: z.string().min(1, "SMTP_USER is required"),
  SMTP_PASS: z.string().min(1, "SMTP_PASS is required"),
  CONTACT_TO: z.string().email("CONTACT_TO must be a valid email"),
  UPSTASH_REDIS_REST_URL: z.string().url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
  TURNSTILE_SECRET_KEY: z.string().min(1).optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

/**
 * Lazily parses server-only environment variables when needed at runtime
 * so static builds and client imports do not fail when SMTP secrets are absent.
 */
export function getServerEnv(): ServerEnv {
  return serverEnvSchema.parse({
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    CONTACT_TO: process.env.CONTACT_TO,
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL || undefined,
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN || undefined,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY || undefined,
  });
}
