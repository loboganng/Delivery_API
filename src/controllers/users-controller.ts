import { Request, Response, NextFunction } from "express"
import { AppError } from "@/utils/AppError"
import { prisma } from "@/database/prisma"
import { hash } from "bcrypt"
import { z } from "zod"

class UsersController {
  async create(request: Request, response: Response, next: NextFunction){
    const bodySchema = z.object({
      name: z.string().trim().min(2),
      email: z.string().email(),
      password: z.string().min(6)
    })

    const { name, email, password } = bodySchema.parse(request.body)

    //Check if user exists
    const userWithSameEmail = await prisma.user.findFirst({ where: { email } })

    //If exists, throw error
    if (userWithSameEmail) {
      throw new AppError("User with same email already exists")
    }

    const hashedPassword = await hash(password, 8)

    //Insert data of new user into const user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword
      }
    })

    //Rename password just so it won't conflict with previous password variable
    //Deestructuring user:
    //Password goes into "_" and use the SPREAD OPERATOR
    //To dump the rest of the atributes into userWithoutPassword
    const { password: _,  ...userWithoutPassword } = user

    //This way we can return the data of the user, without exposing the password
    return response.status(201).json(userWithoutPassword)
  }
}

export { UsersController }