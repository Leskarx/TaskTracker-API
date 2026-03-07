import request from "supertest"
import app from "../src/app.js"

let token

describe("Task API", () => {

  beforeAll(async () => {

    const login = await request(app)
      .post("/auth/login")
      .send({
        email: "testuser@test.com",
        password: "123456"
      })

    token = login.body.token

  })

  test("Create task", async () => {

    const res = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test Task",
        description: "Testing task creation"
      })

    expect(res.statusCode).toBe(201)
    expect(res.body.task).toHaveProperty("title")

  })

})