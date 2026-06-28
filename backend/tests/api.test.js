import request from "supertest";
import { app, startServer } from "../server.js";

describe("Task API", () => {
  beforeAll((done) => {
    startServer().then(() => done());
  });

  afterAll((done) => {
    process.exit(0);
    done();
  });

  it("GET / should return API status", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual("Task Tracker API is running");
  });
});
