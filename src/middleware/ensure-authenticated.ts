import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";

import { authConfig } from "@/configs/auth";
import { AppError } from "@/utils/AppError";

interface TokenPayLoad {
  role: string
  sub: string
}

function ensureAuthenticated(request: Request, response: Response, next: NextFunction) {
  try {
    //Retrieving auth contained in the header of the request
    const authHeader = request.headers.authorization

    //If not present, thro error
    if (!authHeader) {
      throw new AppError("JWT token not found", 401)
    }

    //Split the "Bearer" string
    const [, token] = authHeader.split(" ")

    const { role, sub: user_id } = verify(token, authConfig.jwt.secret) as TokenPayLoad

    //We create a new namespace to inject the user inside a request
    request.user = {
      id: user_id,
      role
    }

    return next()
  } catch (error) {
    throw new AppError("Invalid JWT token", 401)
  }
}

export { ensureAuthenticated }