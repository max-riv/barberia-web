import { describe, expect, it } from "vitest";

import { getFeaturedHaircuts, HAIRCUTS, hasHaircuts } from "@/lib/gallery";

describe("HAIRCUTS", () => {
  it("es un arreglo (hoy vacío)", () => {
    expect(Array.isArray(HAIRCUTS)).toBe(true);
    expect(HAIRCUTS).toEqual([]);
  });
});

describe("hasHaircuts", () => {
  it("devuelve false con la lista vacía", () => {
    expect(hasHaircuts()).toBe(false);
  });
});

describe("getFeaturedHaircuts", () => {
  it("devuelve un arreglo vacío con la lista vacía", () => {
    expect(getFeaturedHaircuts()).toEqual([]);
  });

  it("es segura con count <= 0", () => {
    expect(getFeaturedHaircuts(0)).toEqual([]);
    expect(getFeaturedHaircuts(-1)).toEqual([]);
  });
});
