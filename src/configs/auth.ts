import { env } from "@/env";

export const authConfig = {
  jwt: {
    secret: env.JWT_SECRET, //We'll create a .env variable to hold the secret and validate
    expiresIn: "1d"
  }
}