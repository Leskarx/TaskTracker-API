import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

describe("Utility Unit Tests", () => {

  test("Password hashing works", async () => {

    const password = "123456"

    const hashed = await bcrypt.hash(password, 10)

    const match = await bcrypt.compare(password, hashed)

    expect(match).toBe(true)

  })

  test("JWT token generation", () => {

    const token = jwt.sign(
      { userId: 1 },
      "testsecret",
      { expiresIn: "1h" }
    )

    const decoded = jwt.verify(token, "testsecret")

    expect(decoded.userId).toBe(1)

  })

  test("JWT invalid token fails", () => {

    const token = jwt.sign(
      { userId: 1 },
      "secret"
    )

    expect(() => {
      jwt.verify(token, "wrongsecret")
    }).toThrow()

  })

})