import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient({
  //Usamos a variável de env pra saber se é prod ou dev env, assim conseguimos ver os logs
  //Se for prod env, retorna nada, se for dev env retorna os logs
  log: process.env.NODE_ENV === "production" ? [] : ["query"]
})