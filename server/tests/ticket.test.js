import request from "supertest";
import app from "../index.js";
import mongoose from "mongoose";

let token;

beforeAll(async () => {
  const res = await request(app)
    .post("/api/auth/login")
    .send({ email: "user@test.com", password: "user123" });
  token = res.body.token;
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Tickets API", () => {
  it("should list user tickets", async () => {
    const res = await request(app)
      .get("/api/tickets")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should create a new ticket", async () => {
    const res = await request(app)
      .post("/api/tickets")
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Test ticket", description: "Testing", category: "test" });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Test ticket");
  });
});
