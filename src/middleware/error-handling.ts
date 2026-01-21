import { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/AppError";
import { ZodError } from "zod";

//Error handling function
export function errorHandling(error: any, request: Request, response: Response, next: NextFunction) {
  //Error handling by our custom Class
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({ message: error.message })
  }

  //Error handling for Zod validation
  if (error instanceof ZodError) {
    return response.status(400).json({
      message: "Validation error",
      issues: error.format()
    })
  }

  //Else, more generic erro handling
  return response.status(500).json({ message: error.message })
}