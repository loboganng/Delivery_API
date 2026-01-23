//This file will be used to validate env variables, using Zod

import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string(),
  PORT: z.coerce.number().default(3333) //Will force it into a number with coerce
})

export const env = envSchema.parse(process.env)