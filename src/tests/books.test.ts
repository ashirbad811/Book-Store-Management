import request from "supertest";
import app from "../app";

describe("GET /books", () => {
  it("should return empty array", async () => {
    const res = await request(app).get("/books");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([]);
  });
});
