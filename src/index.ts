import { Hono } from "hono";

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.get("/message", (c) => {
  return c.text("Hello Adarsh!");
});

app.post("/api/image/city", async (c) => {
  const { city } = await c.req.json();
  return c.json({ city });
});

export default app;
