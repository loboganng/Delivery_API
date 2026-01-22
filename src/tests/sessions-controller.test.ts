import request from "supertest"
import { prisma } from "@/database/prisma"

import { app } from "@/app"

describe("SessionsController", () => {

  let user_id: string

  //Creating afterAll function to always clear test user from DB
  afterAll(async () => {
    await prisma.user.delete({ where: { id: user_id } })
  })

  it("Should authenticate and get access token ", async () => {
    const userResponse = await request(app).post("/users").send({
      name: "Auth Test User",
      email: "auth_test_user@email.com",
      password: "password123"
    })

    user_id = userResponse.body.id

    const sessionResponse = await request(app).post("/sessions").send({
      email: "auth_test_user@email.com",
      password: "password123"
    })

    expect(sessionResponse.status).toBe(200)
    expect(sessionResponse.body.token).toEqual(expect.any(String))
  })
})