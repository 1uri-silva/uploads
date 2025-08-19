import { z } from "zod";

const envSchema = z.object({
  CLOUDFLARE_BUCKET: z.string(),
  CLOUDFLARE_ACCESS_KEY: z.string(),
  CLOUDFLARE_SECRET_KEY: z.string(),
  CLOUDFLARE_ACCOUNT_ID: z.string(),
  CLOUDFLARE_PUBLIC_URL: z.string().url(),

  SECRET_JWT: z.string(),
  SECRET_COOKIE: z.string(),
  DATABASE_URL: z.string().url(),
  PORT: z.string().transform(arg => Number(arg)),
  NODE_ENV: z.enum(['production', 'development']),
})

export const enviroments = envSchema.parse(process.env)
// export type Enviroments = z.infer<typeof envSchema>

// declare global {
//   namespace NodeJS {
//     interface ProcessEnv extends Enviroments { }
//   }
// }

