import { describe, it, expect } from "vitest";
import { qualityGateDemo, calculateDiscount } from "../qualityGateDemo.js";

describe("qualityGateDemo", () => {
  it("should return the demo message", () => {
    expect(qualityGateDemo()).toBe("This is a demo");
  });

  it("should calculate a 10% discount", () => {
    expect(calculateDiscount(100)).toBe(90);
  });
});