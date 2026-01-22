export const authConfig = {
  jwt: {
    secret: process.env.JWT_SECRET, //We'll create a .env variable to hold the secret
    expiresIn: "1d"
  }
}