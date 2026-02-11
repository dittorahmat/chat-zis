import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn utility", () => {
  it("should merge tailwind classes correctly", () => {
    expect(cn("px-2 py-2", "p-4")).toBe("p-4");
  });

  it("should handle conditional classes", () => {
    expect(cn("bg-red-500", false && "bg-blue-500")).toBe("bg-red-500");
  });
});
