import request from "supertest";
import app from "../index.js";
import mongoose from "mongoose";

describe("Auth API", () => {
  afterAll(async () => {
    await mongoose.connection.close();
  });

  it("should login seeded user", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "user@test.com", password: "user123" });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
