import { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/AppError";

//We use an array because there's many roles with permission
function verifyUserAuthorization(role: string[]) {
  return (request: Request, response: Response, next: NextFunction) => {

    if (!request.user) {
      throw new AppError("Unauthorized", 401)
    }

    //If user role is not within the roles
    if (!role.includes(request.user.role)) {
      throw new AppError("Unauthorized", 401)
    }

    return next()
  }
}

export { verifyUserAuthorization }