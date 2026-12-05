import { describe, it, expect } from "vitest";
import { hexToHsl } from "./brand";

describe("hexToHsl", () => {
  it("converte a cor principal padrão", () => expect(hexToHsl("#133A6D")).toEqual([214, 70, 25]));
  it("converte branco e preto", () => {
    expect(hexToHsl("#FFFFFF")).toEqual([0, 0, 100]);
    expect(hexToHsl("#000000")).toEqual([0, 0, 0]);
  });
});
