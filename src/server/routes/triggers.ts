import { Hono } from "hono";
import { createPost } from "../core/post";

export const triggers = new Hono();

// Create a post as soon as the app is installed, so the repro is one install away.
triggers.post("/app-install", async (c) => {
  try {
    await createPost();
  } catch (error) {
    console.error(`Error creating repro post on install: ${error}`);
  }
  return c.json({}, 200);
});
