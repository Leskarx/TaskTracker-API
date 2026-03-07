import request from "supertest"
import app from "../src/app.js"

describe("Auth API", () => {

  test("Register new user", async () => {

    const email = `test${Date.now()}@test.com`

    const res = await request(app)
      .post("/auth/register")
      .send({
        email,
        password: "123456"
      })

    expect(res.statusCode).toBe(201)
    expect(res.body).toHaveProperty("message")

  })

})