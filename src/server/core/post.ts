import { reddit } from "@devvit/web/server";

export const createPost = async () => {
  return await reddit.submitCustomPost({
    title: "Expanded-mode login prompt repro",
  });
};
