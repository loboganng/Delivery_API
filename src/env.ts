//This file will be used to validate env variables, using Zod

import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string()
})

export const env = envSchema.parse(process.env)