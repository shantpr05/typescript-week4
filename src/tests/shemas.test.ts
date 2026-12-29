import { describe, it, expect } from "vitest";
import {
  bookSchema,
  bookIdSchema,
  bookQuerySchema,
} from "../schemas.js";

describe("bookSchema", () => {
  it("accepts valid book data", () => {
    const result = bookSchema.safeParse({
      title: "Clean Code",
      genre: "Technology",
      published_year: 2008,
    });

    expect(result.success).toBe(true);
  });

  it("rejects an empty title", () => {
    const result = bookSchema.safeParse({
      title: "",
      genre: "Technology",
      published_year: 2008,
    });

    expect(result.success).toBe(false);
  });

  it("rejects a missing genre", () => {
    const result = bookSchema.safeParse({
      title: "Clean Code",
      published_year: 2008,
    });

    expect(result.success).toBe(false);
  });

  it("rejects an invalid publication year", () => {
    const result = bookSchema.safeParse({
      title: "Clean Code",
      genre: "Technology",
      published_year: 0,
    });

    expect(result.success).toBe(false);
  });
});

describe("bookIdSchema", () => {
  it("accepts a positive book ID", () => {
    const result = bookIdSchema.safeParse({ id: "5" });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.id).toBe(5);
    }
  });

  it("rejects a non-numeric book ID", () => {
    const result = bookIdSchema.safeParse({ id: "abc" });

    expect(result.success).toBe(false);
  });

  it("rejects a negative book ID", () => {
    const result = bookIdSchema.safeParse({ id: "-1" });

    expect(result.success).toBe(false);
  });
});

describe("bookQuerySchema", () => {
  it("uses default query values", () => {
    const result = bookQuerySchema.safeParse({});

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data).toEqual({
        sort: "id",
        page: 1,
        limit: 10,
      });
    }
  });

  it("accepts valid search and pagination parameters", () => {
    const result = bookQuerySchema.safeParse({
      genre: "Technology",
      search: "Clean",
      sort: "title",
      page: "2",
      limit: "20",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an unsupported sort field", () => {
    const result = bookQuerySchema.safeParse({
      sort: "author",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a limit greater than 50", () => {
    const result = bookQuerySchema.safeParse({
      limit: "100",
    });

    expect(result.success).toBe(false);
  });
});