import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { faker } from "@faker-js/faker";
import { describe, expect, it } from "vitest";

import { blogCoverPath, blogCoverThumbPath, listBlogPosts } from "./blog";

faker.seed(20261204);

const publicRoot = join(dirname(fileURLToPath(import.meta.url)), "../../public");

describe("blogCoverPath", () => {
  it("aponta a capa 1200×630 pelo slug", () => {
    const slug = faker.helpers.slugify(faker.lorem.words(3)).toLowerCase();

    expect(blogCoverPath(slug)).toBe(`/img/blog/${slug}.jpg`);
  });
});

describe("blogCoverThumbPath", () => {
  it("aponta a miniatura 600×315 pelo slug", () => {
    const slug = faker.helpers.slugify(faker.lorem.words(2)).toLowerCase();

    expect(blogCoverThumbPath(slug)).toBe(`/img/blog/${slug}-sm.jpg`);
  });
});

describe("capas publicadas", () => {
  it("guarda jpg master e miniatura para cada post", () => {
    const posts = listBlogPosts();
    expect(posts.length).toBe(8);

    for (const post of posts) {
      const master = join(publicRoot, "img", "blog", `${post.slug}.jpg`);
      const thumb = join(publicRoot, "img", "blog", `${post.slug}-sm.jpg`);

      expect(existsSync(master), master).toBe(true);
      expect(existsSync(thumb), thumb).toBe(true);
      expect(statSync(master).size).toBeGreaterThan(20_000);
      expect(statSync(thumb).size).toBeGreaterThan(5_000);
    }
  });
});
