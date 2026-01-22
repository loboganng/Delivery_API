import request from "supertest"
import { prisma } from "@/database/prisma"

import { app } from "@/app"

describe("UsersController", () => {
  let user_id: string

  //Creating afterAll function to always clear test user from DB
  afterAll(async () => {
    await prisma.user.delete({ where: { id: user_id } })
  })

  it("should create a new user successfully", async () => {
    const response = await request(app).post("/users").send({
      name: "Test User",
      email: "testuser@email.com",
      password: "password123"
    })


    //Validating if it was created
    expect(response.status).toBe(201)
    //If validated, there should be an ID
    expect(response.body).toHaveProperty("id")
    //Validate if user created was our test user
    expect(response.body.name).toBe("Test User")

    user_id = response.body.id
  })

  it("should throw an error if user with the same email already exists", async () => {
    const response = await request(app).post("/users").send({
      name: "Duplicate User",
      email: "testuser@email.com",
      password: "password123"
    })

    //If user exists, statusCode should be 400
    expect(response.status).toBe(400)
    //And should return the following message
    expect(response.body.message).toBe("User with same email already exists")
  })

  it("should throw a validation error if email is invalid", async () => {
    const response = await request(app).post("/users").send({
      name: "Test User",
      email: "invalid-email",
      password: "password123"
    })

    expect(response.status).toBe(400)
    expect(response.body.message).toBe("Validation error")
  })
})